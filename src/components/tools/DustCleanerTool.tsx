import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import { type BoostLevel, sharedAudioEngine } from '../../utils/audioEngine';
import { computeDustSweepFrequency, formatDuration } from '../../utils/audioLogic';
import { WaveformCanvas } from '../WaveformCanvas';

interface DustCleanerToolProps {
  theme: 'light' | 'dark';
  onSessionComplete?: (detail: string, durationSec: number) => void;
}

const INTENSITY_MODES = [
  { id: 'balanced', label: 'Balanced Sweep', duration: 45, pulse: 2.5, desc: 'Cycles smoothly across 110–480 Hz to shake loose everyday pocket lint.' },
  { id: 'deep', label: 'Deep Rumble', duration: 60, pulse: 3.5, desc: 'Stronger pulsed transitions tuned for stubborn dry dust around bottom grilles.' },
  { id: 'earpiece', label: 'Earpiece Care', duration: 30, pulse: 1.5, desc: 'Shorter, gentler sweep suited for narrow top call-speaker slits.' },
] as const;

const BOOST_OPTIONS: { id: BoostLevel; label: string }[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'loud', label: 'Loud' },
  { id: 'max', label: 'Max Boost' },
];

export const DustCleanerTool: React.FC<DustCleanerToolProps> = ({ theme, onSessionComplete }) => {
  const [selectedId, setSelectedId] = useState<'balanced' | 'deep' | 'earpiece'>('balanced');
  const [volume, setVolume] = useState(1);
  const [boost, setBoost] = useState<BoostLevel>('max');
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [hz, setHz] = useState(110);
  const [completed, setCompleted] = useState(false);

  const timerRef = useRef<number | null>(null);
  const startRef = useRef(0);
  const modeObj = INTENSITY_MODES.find((m) => m.id === selectedId) ?? INTENSITY_MODES[0];

  useEffect(() => {
    if (playing) sharedAudioEngine.setVolume(volume);
  }, [volume, playing]);

  useEffect(() => {
    if (playing) sharedAudioEngine.setBoost(boost);
  }, [boost, playing]);

  const stop = (done = false) => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    sharedAudioEngine.stop();
    setPlaying(false);
    if (done) {
      setCompleted(true);
      setElapsed(modeObj.duration);
      onSessionComplete?.(`${modeObj.label} (110–480 Hz · ${boost.toUpperCase()})`, modeObj.duration);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      sharedAudioEngine.stop();
    };
  }, []);

  const handleStart = () => {
    setCompleted(false);
    setElapsed(0);
    setHz(110);
    startRef.current = performance.now();
    setPlaying(true);

    sharedAudioEngine.startTone({
      frequency: 110,
      waveform: boost === 'max' ? 'sawtooth' : 'triangle',
      volume,
      pulseRateHz: modeObj.pulse,
      boost,
      addHarmonic: true,
    });

    timerRef.current = window.setInterval(() => {
      const sec = (performance.now() - startRef.current) / 1000;
      if (sec >= modeObj.duration) {
        stop(true);
        return;
      }
      setElapsed(sec);
      const next = computeDustSweepFrequency(sec);
      setHz(next);
      sharedAudioEngine.setFrequency(next);
    }, 90);
  };

  const progress = Math.min(100, (elapsed / modeObj.duration) * 100);

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap gap-2 mb-6">
        {INTENSITY_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            disabled={playing}
            onClick={() => {
              setSelectedId(m.id);
              setCompleted(false);
              setElapsed(0);
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors ${
              selectedId === m.id
                ? 'border-[#0B57D0] bg-blue-50 dark:bg-blue-950/60 text-[#0B57D0] dark:text-[#60A5FA]'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50'
            }`}
          >
            {m.label} · {m.duration}s
          </button>
        ))}
      </div>

      <WaveformCanvas
        analyser={sharedAudioEngine.getAnalyser()}
        active={playing}
        frequency={hz}
        variant="bars"
        height={136}
        theme={theme}
      />

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <p className="font-mono tabular-nums text-3xl font-semibold text-slate-900 dark:text-white">
            {hz} <span className="text-sm font-medium text-slate-500">Hz</span>
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{modeObj.desc}</p>
        </div>
        <div className="text-right shrink-0">
          <p className="font-mono tabular-nums text-xl font-semibold text-slate-900 dark:text-white">
            {formatDuration(playing ? modeObj.duration - elapsed : modeObj.duration)}
          </p>
          <p className="text-xs text-slate-500">{playing ? 'remaining' : 'total'}</p>
        </div>
      </div>

      <div className="mt-4 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-[#0B57D0] dark:bg-[#60A5FA] transition-[width] duration-150"
          style={{ width: `${playing || completed ? progress : 0}%` }}
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="dust-volume"
          className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-2"
        >
          <span className="inline-flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5" /> Sweep volume
          </span>
          <span className="font-mono tabular-nums">{Math.round(volume * 100)}%</span>
        </label>
        <input
          id="dust-volume"
          type="range"
          min={0.15}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-full acoustic-slider"
        />
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          Loudness boost
        </span>
        <div
          role="group"
          aria-label="Loudness boost level"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80"
        >
          {BOOST_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setBoost(opt.id)}
              aria-pressed={boost === opt.id}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                boost === opt.id
                  ? 'bg-[#0B57D0] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        {!playing ? (
          <button
            type="button"
            onClick={handleStart}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-xl transition-colors cursor-pointer"
          >
            {completed ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{completed ? 'Run Dust Sweep Again' : 'Start Dust Sweep'}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => stop(false)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-xl transition-colors cursor-pointer"
          >
            <Square className="w-4 h-4 fill-current" />
            <span>Stop Sweep</span>
          </button>
        )}
      </div>

      {completed && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-sm text-emerald-900 dark:text-emerald-200"
        >
          <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
          <p>
            Dust sweep completed. Lightly brush the outer perforations sideways with a clean, dry
            soft-bristle brush to remove loosened lint.
          </p>
        </div>
      )}
    </div>
  );
};
