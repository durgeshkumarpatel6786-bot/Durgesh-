import type { NoiseType, StereoChannel, WaveformType } from '../types/speaker';
import { clampFrequency, clampVolume, getBoostMultiplier } from './audioLogic';

export type BoostLevel = 'normal' | 'loud' | 'max';

function createSoftClipCurve(amount = 2.4): Float32Array<ArrayBuffer> {
  const samples = 2048;
  const buffer = new ArrayBuffer(samples * 4);
  const curve = new Float32Array(buffer);
  const norm = Math.tanh(amount);
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    curve[i] = Math.tanh(x * amount) / norm;
  }
  return curve;
}

export class SpeakerAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private driveGain: GainNode | null = null;
  private shaper: WaveShaperNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private analyser: AnalyserNode | null = null;
  private panner: StereoPannerNode | null = null;
  private oscillator: OscillatorNode | null = null;
  private subOscillator: OscillatorNode | null = null;
  private subGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private lfoOsc: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;
  private currentBoost: BoostLevel = 'max';

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (!this.driveGain) {
      this.driveGain = this.ctx.createGain();
      this.driveGain.gain.value = 1;
    }
    if (!this.shaper) {
      this.shaper = this.ctx.createWaveShaper();
      this.shaper.curve = createSoftClipCurve(2.2);
      this.shaper.oversample = '2x';
    }
    if (!this.compressor) {
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -6;
      this.compressor.knee.value = 3;
      this.compressor.ratio.value = 12;
      this.compressor.attack.value = 0.002;
      this.compressor.release.value = 0.08;
    }
    if (!this.masterGain) {
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
    }
    if (!this.panner) {
      this.panner = this.ctx.createStereoPanner();
    }
    if (!this.analyser) {
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = 0.78;
      // Chain: source -> driveGain -> shaper (RMS loud makeup) -> compressor limiter -> masterGain -> panner -> analyser -> destination
      this.driveGain.connect(this.shaper);
      this.shaper.connect(this.compressor);
      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.panner);
      this.panner.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public startTone(options: {
    frequency: number;
    waveform?: WaveformType;
    volume?: number;
    pan?: number;
    pulseRateHz?: number;
    boost?: BoostLevel;
    addHarmonic?: boolean;
  }): void {
    const ctx = this.ensureContext();
    this.stopSourcesOnly();

    const boostLevel = options.boost ?? 'normal';
    this.currentBoost = boostLevel;
    const freq = clampFrequency(options.frequency);

    const osc = ctx.createOscillator();
    osc.type = options.waveform ?? 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    const toneGain = ctx.createGain();
    toneGain.gain.setValueAtTime(1, ctx.currentTime);

    // Optional upper harmonic reinforcement makes tiny phone speakers sound MUCH louder & vibrate stronger
    if (options.addHarmonic && boostLevel !== 'normal') {
      const harmonic = ctx.createOscillator();
      const hGain = ctx.createGain();
      harmonic.type = boostLevel === 'max' ? 'triangle' : 'sine';
      harmonic.frequency.setValueAtTime(Math.min(20000, freq * 2), ctx.currentTime);
      hGain.gain.setValueAtTime(boostLevel === 'max' ? 0.52 : 0.28, ctx.currentTime);
      harmonic.connect(hGain);
      hGain.connect(toneGain);
      harmonic.start();
      this.subOscillator = harmonic;
      this.subGain = hGain;
    }

    if (options.pulseRateHz && options.pulseRateHz > 0) {
      const lfo = ctx.createOscillator();
      const lfoDepth = ctx.createGain();
      lfo.type = 'square';
      lfo.frequency.setValueAtTime(options.pulseRateHz, ctx.currentTime);
      lfoDepth.gain.setValueAtTime(0.4, ctx.currentTime);
      toneGain.gain.setValueAtTime(0.65, ctx.currentTime);
      lfo.connect(lfoDepth);
      lfoDepth.connect(toneGain.gain);
      lfo.start();
      this.lfoOsc = lfo;
      this.lfoGain = lfoDepth;
    }

    osc.connect(toneGain);
    toneGain.connect(this.driveGain!);
    osc.start();
    this.oscillator = osc;

    this.setBoost(boostLevel);
    this.setPan(options.pan ?? 0);
    this.setVolume(options.volume ?? 1);
  }

  public startNoise(options: { type: NoiseType; volume?: number; pan?: number; boost?: BoostLevel }): void {
    const ctx = this.ensureContext();
    this.stopSourcesOnly();

    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    if (options.type === 'white') {
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    } else if (options.type === 'pink') {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.16;
        b6 = white * 0.115926;
      }
    } else {
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 3.4;
      }
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(this.driveGain!);
    src.start();
    this.noiseSource = src;

    this.setBoost(options.boost ?? 'loud');
    this.setPan(options.pan ?? 0);
    this.setVolume(options.volume ?? 0.8);
  }

  public playChime(channel: StereoChannel = 'both', volume = 0.85): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const notes =
      channel === 'left'
        ? [523.25, 659.25]
        : channel === 'right'
        ? [659.25, 783.99]
        : [523.25, 659.25, 783.99];
    const panVal = channel === 'left' ? -1 : channel === 'right' ? 1 : 0;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const panner = ctx.createStereoPanner();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.15);
      panner.pan.setValueAtTime(panVal, now + idx * 0.15);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.15);
      gain.gain.exponentialRampToValueAtTime(Math.min(0.95, clampVolume(volume) * 0.85), now + idx * 0.15 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.15 + 0.55);
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(ctx.destination);
      osc.start(now + idx * 0.15);
      osc.stop(now + idx * 0.15 + 0.6);
    });
  }

  public setFrequency(hz: number): void {
    if (!this.ctx || !this.oscillator) return;
    const clamped = clampFrequency(hz);
    this.oscillator.frequency.setTargetAtTime(clamped, this.ctx.currentTime, 0.025);
    if (this.subOscillator) {
      this.subOscillator.frequency.setTargetAtTime(Math.min(20000, clamped * 2), this.ctx.currentTime, 0.025);
    }
  }

  public setWaveform(type: WaveformType): void {
    if (this.oscillator) {
      this.oscillator.type = type;
    }
  }

  public setBoost(level: BoostLevel): void {
    this.currentBoost = level;
    if (!this.ctx || !this.driveGain || !this.shaper) return;
    const mult = getBoostMultiplier(level);
    this.driveGain.gain.setTargetAtTime(mult, this.ctx.currentTime, 0.03);
    if (level === 'max') {
      this.shaper.curve = createSoftClipCurve(3.4);
    } else if (level === 'loud') {
      this.shaper.curve = createSoftClipCurve(2.2);
    } else {
      this.shaper.curve = createSoftClipCurve(1.1);
    }
    if (this.subGain) {
      this.subGain.gain.setTargetAtTime(
        level === 'max' ? 0.52 : level === 'loud' ? 0.28 : 0,
        this.ctx.currentTime,
        0.03
      );
    }
  }

  public setVolume(vol: number): void {
    if (!this.ctx || !this.masterGain) return;
    // Allow full 1.0 unity ceiling without previous 0.85 reduction
    const safe = Math.max(0.0001, clampVolume(vol));
    this.masterGain.gain.setTargetAtTime(safe, this.ctx.currentTime, 0.03);
  }

  public setPan(pan: number): void {
    if (!this.ctx || !this.panner) return;
    const clamped = Math.max(-1, Math.min(1, pan));
    this.panner.pan.setTargetAtTime(clamped, this.ctx.currentTime, 0.02);
  }

  public getBoost(): BoostLevel {
    return this.currentBoost;
  }

  private stopSourcesOnly(): void {
    for (const node of [this.oscillator, this.subOscillator, this.noiseSource, this.lfoOsc]) {
      if (node) {
        try {
          node.stop();
          node.disconnect();
        } catch {
          // already stopped
        }
      }
    }
    this.oscillator = null;
    this.subOscillator = null;
    this.noiseSource = null;
    this.lfoOsc = null;

    if (this.subGain) {
      try {
        this.subGain.disconnect();
      } catch {
        // ignore
      }
      this.subGain = null;
    }
    if (this.lfoGain) {
      try {
        this.lfoGain.disconnect();
      } catch {
        // ignore
      }
      this.lfoGain = null;
    }
  }

  public stop(): void {
    if (this.ctx && this.masterGain) {
      try {
        this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.02);
      } catch {
        // ignore
      }
    }
    this.stopSourcesOnly();
  }

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.driveGain = null;
      this.shaper = null;
      this.compressor = null;
      this.masterGain = null;
      this.panner = null;
      this.analyser = null;
    }
  }
}

export const sharedAudioEngine = new SpeakerAudioEngine();
