import React, { useEffect, useState } from 'react';
import { Bell, Square, Volume2 } from 'lucide-react';
import type { NoiseType } from '../../types/speaker';
import { sharedAudioEngine } from '../../utils/audioEngine';
import { WaveformCanvas } from '../WaveformCanvas';

interface SpeakerCheckToolProps {
  theme: 'light' | 'dark';
}

const NOISE_OPTIONS: { id: NoiseType; label: string; desc: string }[] = [
  { id: 'pink', label: 'Pink Noise', desc: 'Balanced per-octave energy for judging overall clarity.' },
  { id: 'white', label: 'White Noise', desc: 'Bright flat spectrum helpful for detecting muted treble.' },
  { id: 'brown', label: 'Brown Noise', desc: 'Deep warm energy ideal for checking midrange warmth and rumble.' },
];

export const SpeakerCheckTool: React.FC<SpeakerCheckToolProps> = ({ theme }) => {
  const [activeNoise, setActiveNoise] = useState<NoiseType | null>(null);
  const [volume, setVolume] = useState(0.8);

  useEffect(() => {
    return () => {
      sharedAudioEngine.stop();
    };
  }, []);

  useEffect(() => {
    if (activeNoise) sharedAudioEngine.setVolume(volume);
  }, [volume, activeNoise]);

  const playNoise = (type: NoiseType) => {
    if (activeNoise === type) {
      sharedAudioEngine.stop();
      setActiveNoise(null);
      return;
    }
    setActiveNoise(type);
    sharedAudioEngine.startNoise({ type, volume, boost: 'loud' });
  };

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Compare sound clarity after running Water Eject or Dust Cleaner.
        </p>
        <span className="font-mono text-xs text-slate-500">
          {activeNoise ? `Playing ${activeNoise} noise` : 'Idle'}
        </span>
      </div>

      <WaveformCanvas
        analyser={sharedAudioEngine.getAnalyser()}
        active={activeNoise !== null}
        variant="bars"
        height={124}
        theme={theme}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {NOISE_OPTIONS.map((opt) => {
          const active = activeNoise === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => playNoise(opt.id)}
              className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                active
                  ? 'border-[#0B57D0] bg-blue-50 dark:bg-blue-950/60'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/80'
              }`}
            >
              <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                {active ? `Stop ${opt.label}` : opt.label}
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400 mt-1">
                {opt.desc}
              </span>
            </button>
          );
        })}
      </div>

      <div>
        <label htmlFor="check-vol" className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">
          <span className="inline-flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5" /> Test Volume
          </span>
          <span className="font-mono tabular-nums">{Math.round(volume * 100)}%</span>
        </label>
        <input
          id="check-vol"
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
          onClick={() => sharedAudioEngine.playChime('both', volume)}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-xl transition-colors cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          <span>Play Clarity Chime</span>
        </button>
        {activeNoise && (
          <button
            type="button"
            onClick={() => {
              sharedAudioEngine.stop();
              setActiveNoise(null);
            }}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl transition-colors cursor-pointer"
          >
            <Square className="w-4 h-4 fill-current" />
            <span>Stop Noise</span>
          </button>
        )}
      </div>
    </div>
  );
};
