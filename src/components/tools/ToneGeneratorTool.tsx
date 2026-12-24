import React, { useEffect, useState } from 'react';
import { Play, Square, Volume2 } from 'lucide-react';
import type { WaveformType } from '../../types/speaker';
import { sharedAudioEngine } from '../../utils/audioEngine';
import {
  clampFrequency,
  freqToMusicalNote,
  freqToSlider,
  sliderToFreq,
} from '../../utils/audioLogic';
import { WaveformCanvas } from '../WaveformCanvas';

interface ToneGeneratorToolProps {
  theme: 'light' | 'dark';
}

const WAVEFORMS: { id: WaveformType; label: string }[] = [
  { id: 'sine', label: 'Sine' },
  { id: 'triangle', label: 'Triangle' },
  { id: 'square', label: 'Square' },
  { id: 'sawtooth', label: 'Sawtooth' },
];

const PRESETS = [
  { hz: 60, label: 'Sub Bass' },
  { hz: 165, label: 'Water Eject' },
  { hz: 440, label: 'Concert A4' },
  { hz: 1000, label: 'Reference 1k' },
  { hz: 4000, label: 'Presence' },
  { hz: 12000, label: 'High Treble' },
];

export const ToneGeneratorTool: React.FC<ToneGeneratorToolProps> = ({ theme }) => {
  const [frequency, setFrequency] = useState(440);
  const [hzInput, setHzInput] = useState('440');
  const [waveform, setWaveform] = useState<WaveformType>('sine');
  const [volume, setVolume] = useState(0.75);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    return () => {
      sharedAudioEngine.stop();
    };
  }, []);

  useEffect(() => {
    if (playing) sharedAudioEngine.setVolume(volume);
  }, [volume, playing]);

  const applyFrequency = (nextHz: number) => {
    const safe = clampFrequency(nextHz);
    setFrequency(safe);
    setHzInput(String(safe));
    if (playing) {
      sharedAudioEngine.setFrequency(safe);
    }
  };

  const togglePlay = () => {
    if (playing) {
      sharedAudioEngine.stop();
      setPlaying(false);
    } else {
      sharedAudioEngine.startTone({ frequency, waveform, volume, boost: 'loud' });
      setPlaying(true);
    }
  };

  const handleWaveform = (next: WaveformType) => {
    setWaveform(next);
    if (playing) sharedAudioEngine.setWaveform(next);
  };

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Selected Frequency
          </p>
          <p className="font-mono tabular-nums text-4xl sm:text-5xl font-semibold text-slate-900 dark:text-white mt-1">
            {frequency} <span className="text-lg font-medium text-slate-500">Hz</span>
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Nearest pitch: <span className="font-mono font-medium text-slate-700 dark:text-slate-200">{freqToMusicalNote(frequency)}</span> · {waveform.charAt(0).toUpperCase() + waveform.slice(1)} wave
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="tone-hz-input" className="text-xs font-medium text-slate-600 dark:text-slate-300">
            Exact Hz
          </label>
          <input
            id="tone-hz-input"
            type="number"
            min={20}
            max={20000}
            value={hzInput}
            onChange={(e) => {
              setHzInput(e.target.value);
              const parsed = Number(e.target.value);
              if (Number.isFinite(parsed) && parsed >= 20 && parsed <= 20000) {
                setFrequency(parsed);
                if (playing) sharedAudioEngine.setFrequency(parsed);
              }
            }}
            onBlur={() => applyFrequency(Number(hzInput))}
            className="w-28 px-3 py-2 font-mono tabular-nums text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
          />
        </div>
      </div>

      <WaveformCanvas
        analyser={sharedAudioEngine.getAnalyser()}
        active={playing}
        frequency={frequency}
        height={132}
        theme={theme}
      />

      <div>
        <label htmlFor="tone-slider" className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">
          <span>20 Hz (Sub Bass)</span>
          <span>20,000 Hz (Treble)</span>
        </label>
        <input
          id="tone-slider"
          type="range"
          min={0}
          max={1000}
          step={1}
          value={freqToSlider(frequency)}
          onChange={(e) => applyFrequency(sliderToFreq(Number(e.target.value)))}
          className="w-full acoustic-slider"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">
            Waveform
          </span>
          <div className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-full">
            {WAVEFORMS.map((wf) => (
              <button
                key={wf.id}
                type="button"
                onClick={() => handleWaveform(wf.id)}
                className={`flex-1 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  waveform === wf.id
                    ? 'bg-white dark:bg-slate-900 text-[#0B57D0] dark:text-[#60A5FA] shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {wf.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="tone-vol" className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">
            <span className="inline-flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5" /> Volume (keep low for square waves)
            </span>
            <span className="font-mono tabular-nums">{Math.round(volume * 100)}%</span>
          </label>
          <input
            id="tone-vol"
            type="range"
            min={0.05}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full acoustic-slider"
          />
        </div>
      </div>

      <div>
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">
          Quick Frequency Presets
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.hz}
              type="button"
              onClick={() => applyFrequency(p.hz)}
              className={`px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                Math.round(frequency) === p.hz
                  ? 'border-[#0B57D0] bg-blue-50 dark:bg-blue-950/60 text-[#0B57D0] dark:text-[#60A5FA]'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
              }`}
            >
              <span className="block font-mono tabular-nums text-xs font-semibold">{p.hz} Hz</span>
              <span className="block text-[11px] opacity-80">{p.label}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={togglePlay}
        className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
          playing
            ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
            : 'bg-[#0B57D0] hover:bg-[#0842A0] text-white'
        }`}
      >
        {playing ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
        <span>{playing ? 'Stop Tone' : 'Play Tone'}</span>
      </button>
    </div>
  );
};
