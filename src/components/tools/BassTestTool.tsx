import React, { useEffect, useRef, useState } from 'react';
import { Play, Square, Volume2 } from 'lucide-react';
import { sharedAudioEngine } from '../../utils/audioEngine';
import { WaveformCanvas } from '../WaveformCanvas';

interface BassTestToolProps {
  theme: 'light' | 'dark';
}

const BASS_STEPS = [25, 30, 40, 50, 60, 80, 100, 120, 160];

export const BassTestTool: React.FC<BassTestToolProps> = ({ theme }) => {
  const [hz, setHz] = useState(60);
  const [volume, setVolume] = useState(0.9);
  const [mode, setMode] = useState<'idle' | 'tone' | 'sweep'>('idle');
  const sweepRef = useRef<number | null>(null);

  const stop = () => {
    if (sweepRef.current !== null) {
      window.clearInterval(sweepRef.current);
      sweepRef.current = null;
    }
    sharedAudioEngine.stop();
    setMode('idle');
  };

  useEffect(() => {
    return () => {
      if (sweepRef.current !== null) window.clearInterval(sweepRef.current);
      sharedAudioEngine.stop();
    };
  }, []);

  useEffect(() => {
    if (mode !== 'idle') sharedAudioEngine.setVolume(volume);
  }, [volume, mode]);

  const playStep = (stepHz: number) => {
    if (sweepRef.current !== null) {
      window.clearInterval(sweepRef.current);
      sweepRef.current = null;
    }
    setHz(stepHz);
    setMode('tone');
    sharedAudioEngine.startTone({ frequency: stepHz, waveform: 'sine', volume, boost: 'max', addHarmonic: true });
  };

  const startSweep = () => {
    stop();
    const start = performance.now();
    const durationSec = 14;
    setHz(25);
    setMode('sweep');
    sharedAudioEngine.startTone({ frequency: 25, waveform: 'sine', volume, boost: 'max', addHarmonic: true });

    sweepRef.current = window.setInterval(() => {
      const elapsed = (performance.now() - start) / 1000;
      if (elapsed >= durationSec) {
        stop();
        return;
      }
      const next = Math.round(25 + (elapsed / durationSec) * 195);
      setHz(next);
      sharedAudioEngine.setFrequency(next);
    }, 80);
  };

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Low-Frequency Output</p>
          <p className="font-mono tabular-nums text-4xl font-semibold text-slate-900 dark:text-white mt-1">
            {hz} <span className="text-lg font-medium text-slate-500">Hz</span>
          </p>
        </div>
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
          {mode === 'sweep' ? 'Sweeping 25–220 Hz' : mode === 'tone' ? 'Steady sub-bass' : 'Ready'}
        </span>
      </div>

      <WaveformCanvas
        analyser={sharedAudioEngine.getAnalyser()}
        active={mode !== 'idle'}
        frequency={hz}
        height={124}
        theme={theme}
      />

      <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
        {BASS_STEPS.map((step) => (
          <button
            key={step}
            type="button"
            onClick={() => playStep(step)}
            className={`py-2.5 text-xs font-mono tabular-nums font-semibold rounded-lg border transition-colors cursor-pointer ${
              mode === 'tone' && hz === step
                ? 'border-[#0B57D0] bg-blue-50 dark:bg-blue-950/60 text-[#0B57D0] dark:text-[#60A5FA]'
                : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
            }`}
          >
            {step}
          </button>
        ))}
      </div>

      <div>
        <label htmlFor="bass-vol" className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">
          <span className="inline-flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5" /> Test Volume
          </span>
          <span className="font-mono tabular-nums">{Math.round(volume * 100)}%</span>
        </label>
        <input
          id="bass-vol"
          type="range"
          min={0.1}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-full acoustic-slider"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={startSweep}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-xl transition-colors cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Run 25–220 Hz Sweep</span>
        </button>
        {mode !== 'idle' && (
          <button
            type="button"
            onClick={stop}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl transition-colors cursor-pointer"
          >
            <Square className="w-4 h-4 fill-current" />
            <span>Stop</span>
          </button>
        )}
      </div>
    </div>
  );
};
