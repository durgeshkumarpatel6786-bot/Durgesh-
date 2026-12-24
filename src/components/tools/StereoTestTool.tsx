import React, { useEffect, useRef, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import type { StereoChannel } from '../../types/speaker';
import { sharedAudioEngine } from '../../utils/audioEngine';
import { WaveformCanvas } from '../WaveformCanvas';

interface StereoTestToolProps {
  theme: 'light' | 'dark';
  onSessionComplete?: (detail: string, durationSec: number) => void;
}

export const StereoTestTool: React.FC<StereoTestToolProps> = ({ theme, onSessionComplete }) => {
  const [channel, setChannel] = useState<StereoChannel>('both');
  const [sourceType, setSourceType] = useState<'tone' | 'noise'>('tone');
  const [pan, setPan] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [playing, setPlaying] = useState(false);
  const [activeSide, setActiveSide] = useState<'left' | 'right' | 'both'>('both');

  const altRef = useRef<number | null>(null);
  const startedAtRef = useRef<number>(0);

  const stop = () => {
    if (altRef.current !== null) {
      window.clearInterval(altRef.current);
      altRef.current = null;
    }
    sharedAudioEngine.stop();
    if (playing && startedAtRef.current > 0) {
      const sec = Math.max(1, Math.round((performance.now() - startedAtRef.current) / 1000));
      onSessionComplete?.(`Channel: ${channel}`, sec);
    }
    setPlaying(false);
  };

  useEffect(() => {
    return () => {
      if (altRef.current !== null) window.clearInterval(altRef.current);
      sharedAudioEngine.stop();
    };
  }, []);

  useEffect(() => {
    if (playing) {
      sharedAudioEngine.setVolume(volume);
    }
  }, [volume, playing]);

  const startChannel = (nextChannel: StereoChannel, customPan?: number) => {
    if (altRef.current !== null) {
      window.clearInterval(altRef.current);
      altRef.current = null;
    }

    setChannel(nextChannel);
    const targetPan = customPan !== undefined ? customPan : nextChannel === 'left' ? -1 : nextChannel === 'right' ? 1 : 0;
    setPan(targetPan);
    setActiveSide(nextChannel === 'alternate' ? 'left' : nextChannel === 'both' ? 'both' : nextChannel);
    startedAtRef.current = performance.now();
    setPlaying(true);

    if (sourceType === 'noise') {
      sharedAudioEngine.startNoise({ type: 'pink', volume, pan: targetPan, boost: 'loud' });
    } else {
      sharedAudioEngine.startTone({ frequency: nextChannel === 'right' ? 523.25 : 440, waveform: 'triangle', volume, pan: targetPan, boost: 'loud' });
    }

    if (nextChannel === 'alternate') {
      let current: 'left' | 'right' = 'left';
      altRef.current = window.setInterval(() => {
        current = current === 'left' ? 'right' : 'left';
        setActiveSide(current);
        setPan(current === 'left' ? -1 : 1);
        sharedAudioEngine.setPan(current === 'left' ? -1 : 1);
        if (sourceType === 'tone') {
          sharedAudioEngine.setFrequency(current === 'left' ? 440 : 523.25);
        }
      }, 1100);
    }
  };

  const handlePanSlider = (val: number) => {
    setPan(val);
    if (val < -0.15) setActiveSide('left');
    else if (val > 0.15) setActiveSide('right');
    else setActiveSide('both');
    if (playing) {
      sharedAudioEngine.setPan(val);
    }
  };

  const activeLabel =
    !playing
      ? 'Idle'
      : activeSide === 'left'
      ? 'Playing Left Channel'
      : activeSide === 'right'
      ? 'Playing Right Channel'
      : 'Playing Both Channels';

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
          {(['tone', 'noise'] as const).map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                setSourceType(src);
                if (playing) {
                  stop();
                }
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                sourceType === src
                  ? 'bg-white dark:bg-slate-900 text-[#0B57D0] dark:text-[#60A5FA] shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {src === 'tone' ? 'Pure Tone' : 'Pink Noise'}
            </button>
          ))}
        </div>

        <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
          {activeLabel}
        </span>
      </div>

      {/* Visual Left / Right indicators */}
      <div className="grid grid-cols-2 gap-4">
        {(['left', 'right'] as const).map((side) => {
          const lit = playing && (activeSide === side || activeSide === 'both');
          return (
            <button
              key={side}
              type="button"
              onClick={() => startChannel(side)}
              className={`p-6 rounded-xl border text-center transition-all cursor-pointer ${
                lit
                  ? 'border-[#0B57D0] bg-blue-50 dark:bg-blue-950/60 text-[#0B57D0] dark:text-[#60A5FA]'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <span className="block font-display text-3xl font-bold">
                {side === 'left' ? 'L' : 'R'}
              </span>
              <span className="block text-sm font-medium mt-1">
                {side === 'left' ? 'Left Only' : 'Right Only'}
              </span>
            </button>
          );
        })}
      </div>

      <WaveformCanvas
        analyser={sharedAudioEngine.getAnalyser()}
        active={playing}
        frequency={activeSide === 'right' ? 523 : 440}
        height={108}
        theme={theme}
      />

      {/* Quick channel controls */}
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => startChannel('both')}
          className="px-4 py-2 text-sm font-semibold rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
        >
          Both Center
        </button>
        <button
          type="button"
          onClick={() => startChannel('alternate')}
          className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0B57D0] hover:bg-[#0842A0] text-white transition-colors cursor-pointer"
        >
          Auto Alternate L / R
        </button>
        <button
          type="button"
          onClick={() => sharedAudioEngine.playChime('left', volume)}
          className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
        >
          Ping Left Chime
        </button>
        <button
          type="button"
          onClick={() => sharedAudioEngine.playChime('right', volume)}
          className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
        >
          Ping Right Chime
        </button>
        {playing && (
          <button
            type="button"
            onClick={stop}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 transition-colors cursor-pointer"
          >
            <Square className="w-3.5 h-3.5 fill-current" /> Stop
          </button>
        )}
      </div>

      {/* Balance & Volume sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-slate-100 dark:border-slate-800">
        <div>
          <label htmlFor="stereo-pan" className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">
            <span>Stereo Balance</span>
            <span className="font-mono tabular-nums">
              {pan === 0 ? 'Center' : pan < 0 ? `${Math.round(Math.abs(pan) * 100)}% Left` : `${Math.round(pan * 100)}% Right`}
            </span>
          </label>
          <input
            id="stereo-pan"
            type="range"
            min={-1}
            max={1}
            step={0.05}
            value={pan}
            onChange={(e) => handlePanSlider(Number(e.target.value))}
            className="w-full acoustic-slider"
          />
        </div>
        <div>
          <label htmlFor="stereo-vol" className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">
            <span className="inline-flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5" /> Test Volume
            </span>
            <span className="font-mono tabular-nums">{Math.round(volume * 100)}%</span>
          </label>
          <input
            id="stereo-vol"
            type="range"
            min={0.1}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full acoustic-slider"
          />
        </div>
      </div>
    </div>
  );
};
