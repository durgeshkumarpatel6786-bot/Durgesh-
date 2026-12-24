import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import type { WaterEjectMode } from '../../types/speaker';
import { type BoostLevel, sharedAudioEngine } from '../../utils/audioEngine';
import {
  WATER_EJECT_MODES,
  computeWaterSweepFrequency,
  formatDuration,
} from '../../utils/audioLogic';
import { WaveformCanvas } from '../WaveformCanvas';

interface WaterEjectToolProps {
  theme: 'light' | 'dark';
  compact?: boolean;
  onSessionComplete?: (detail: string, durationSec: number) => void;
}

const DURATIONS = [15, 30, 45, 60];
const MODE_ORDER: WaterEjectMode[] = ['standard', 'gentle', 'deep', 'pulse'];
const BOOST_OPTIONS: { id: BoostLevel; label: string }[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'loud', label: 'Loud' },
  { id: 'max', label: 'Max Boost' },
];

export const WaterEjectTool: React.FC<WaterEjectToolProps> = ({
  theme,
  compact = false,
  onSessionComplete,
}) => {
  const [mode, setMode] = useState<WaterEjectMode>('standard');
  const [duration, setDuration] = useState<number>(30);
  const [volume, setVolume] = useState<number>(1);
  const [boost, setBoost] = useState<BoostLevel>('max');
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [currentHz, setCurrentHz] = useState(WATER_EJECT_MODES.standard.baseHz);
  const [completed, setCompleted] = useState(false);

  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const modeRef = useRef(mode);
  const durationRef = useRef(duration);
  const boostRef = useRef<BoostLevel>(boost);
  const onCompleteRef = useRef(onSessionComplete);

  useEffect(() => {
    modeRef.current = mode;
    if (!playing) {
      setCurrentHz(WATER_EJECT_MODES[mode].baseHz);
    }
  }, [mode, playing]);

  useEffect(() => {
    durationRef.current = duration;
  }, [duration]);

  useEffect(() => {
    boostRef.current = boost;
    if (playing) {
      sharedAudioEngine.setBoost(boost);
    }
  }, [boost, playing]);

  useEffect(() => {
    onCompleteRef.current = onSessionComplete;
  }, [onSessionComplete]);

  useEffect(() => {
    if (playing) {
      sharedAudioEngine.setVolume(volume);
    }
  }, [volume, playing]);

  const stopPlayback = (markCompleted = false) => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    sharedAudioEngine.stop();
    setPlaying(false);
    if (markCompleted) {
      setCompleted(true);
      setElapsed(durationRef.current);
      onCompleteRef.current?.(
        `${WATER_EJECT_MODES[modeRef.current].label} (${WATER_EJECT_MODES[modeRef.current].baseHz} Hz · ${boostRef.current.toUpperCase()})`,
        durationRef.current
      );
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
      sharedAudioEngine.stop();
    };
  }, []);

  const handleStart = () => {
    const activeCfg = WATER_EJECT_MODES[mode];
    setCompleted(false);
    setElapsed(0);
    setCurrentHz(activeCfg.baseHz);
    startTimeRef.current = performance.now();
    setPlaying(true);

    sharedAudioEngine.startTone({
      frequency: activeCfg.baseHz,
      waveform: boost === 'max' ? 'triangle' : 'sine',
      volume,
      pulseRateHz: activeCfg.pulseHz > 0 ? activeCfg.pulseHz : 0,
      boost,
      addHarmonic: true,
    });

    timerRef.current = window.setInterval(() => {
      const sec = (performance.now() - startTimeRef.current) / 1000;
      if (sec >= durationRef.current) {
        stopPlayback(true);
        return;
      }
      setElapsed(sec);
      const nextHz = computeWaterSweepFrequency(modeRef.current, sec);
      setCurrentHz(nextHz);
      sharedAudioEngine.setFrequency(nextHz);
    }, 100);
  };

  const handleModeChange = (nextMode: WaterEjectMode) => {
    setMode(nextMode);
    setCompleted(false);
    setDuration(WATER_EJECT_MODES[nextMode].defaultDurationSec);
    if (playing) {
      const cfg = WATER_EJECT_MODES[nextMode];
      sharedAudioEngine.startTone({
        frequency: cfg.baseHz,
        waveform: boost === 'max' ? 'triangle' : 'sine',
        volume,
        pulseRateHz: cfg.pulseHz > 0 ? cfg.pulseHz : 0,
        boost,
        addHarmonic: true,
      });
      setCurrentHz(cfg.baseHz);
    }
  };

  const activeConfig = WATER_EJECT_MODES[mode];
  const remaining = Math.max(0, duration - elapsed);
  const progress = Math.min(100, (elapsed / duration) * 100);

  return (
    <div
      className={`bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl ${
        compact ? 'p-4 sm:p-5' : 'p-6 sm:p-8'
      }`}
    >
      {/* Mode selector */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${compact ? 'mb-3.5' : 'mb-5'}`}>
        <div
          role="tablist"
          aria-label="Water eject mode"
          className="grid grid-cols-4 sm:inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg w-full sm:w-auto"
        >
          {MODE_ORDER.map((id) => {
            const cfg = WATER_EJECT_MODES[id];
            const selected = mode === id;
            const shortLabel = id === 'deep' ? 'Deep' : id === 'pulse' ? 'Pulse' : cfg.label;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleModeChange(id)}
                className={`px-2 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 text-center cursor-pointer ${
                  selected
                    ? 'bg-white dark:bg-slate-900 text-[#0B57D0] dark:text-[#60A5FA] shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className="sm:hidden">{shortLabel}</span>
                <span className="hidden sm:inline">{cfg.label}</span>
              </button>
            );
          })}
        </div>

        <div className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
          {playing ? 'Active' : completed ? 'Complete' : 'Ready'} · {currentHz.toFixed(0)} Hz
        </div>
      </div>

      {/* Live waveform & numeric readout */}
      <div className="relative">
        <WaveformCanvas
          analyser={sharedAudioEngine.getAnalyser()}
          active={playing}
          frequency={currentHz}
          height={compact ? 82 : 132}
          theme={theme}
        />
        <div className="mt-2.5 flex items-baseline justify-between gap-4">
          <div>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
              {currentHz.toFixed(0)} <span className="text-sm font-medium text-slate-500">Hz</span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
              {activeConfig.description}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-mono tabular-nums text-lg font-semibold text-slate-900 dark:text-slate-100">
              {formatDuration(playing ? remaining : duration)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {playing ? 'remaining' : 'duration'}
            </p>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className={`${compact ? 'mt-3' : 'mt-4'} h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden`}>
        <div
          className="h-full bg-[#0B57D0] dark:bg-[#60A5FA] transition-[width] duration-150 ease-linear"
          style={{ width: `${playing || completed ? progress : 0}%` }}
        />
      </div>

      {/* Controls row */}
      <div className={`${compact ? 'mt-3.5' : 'mt-5'} grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-center`}>
        <div>
          <label
            htmlFor={compact ? 'water-vol-home' : 'water-vol-page'}
            className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
          >
            <span className="inline-flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5" /> Output level
            </span>
            <span className="font-mono tabular-nums">{Math.round(volume * 100)}%</span>
          </label>
          <input
            id={compact ? 'water-vol-home' : 'water-vol-page'}
            type="range"
            min={0.1}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full acoustic-slider"
          />
        </div>

        <div>
          <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
            Cycle length
          </span>
          <div className="flex items-center gap-1.5">
            {DURATIONS.map((sec) => (
              <button
                key={sec}
                type="button"
                disabled={playing}
                onClick={() => {
                  setDuration(sec);
                  setCompleted(false);
                }}
                className={`flex-1 py-1.5 text-xs font-mono tabular-nums font-medium rounded-lg border transition-colors cursor-pointer ${
                  duration === sec
                    ? 'border-[#0B57D0] bg-blue-50 dark:bg-blue-950/60 text-[#0B57D0] dark:text-[#60A5FA]'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50'
                }`}
              >
                {sec}s
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Loudness boost control */}
      <div className={`${compact ? 'mt-3' : 'mt-4'} flex items-center justify-between gap-3`}>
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
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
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

      {/* Primary Action */}
      <div className={`${compact ? 'mt-3.5' : 'mt-5'} flex flex-col sm:flex-row items-stretch sm:items-center gap-3`}>
        {!playing ? (
          <button
            type="button"
            onClick={handleStart}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-xl transition-colors cursor-pointer"
          >
            {completed ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{completed ? 'Run Again' : 'Start Water Eject'}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => stopPlayback(false)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 text-sm font-semibold text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white rounded-xl transition-colors cursor-pointer"
          >
            <Square className="w-4 h-4 fill-current" />
            <span>Stop Sound</span>
          </button>
        )}
      </div>

      {completed && (
        <div
          role="status"
          className="mt-3.5 flex items-start gap-2.5 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200"
        >
          <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <p>
            Cycle finished. Gently blot any visible water droplets from the grille with a dry cloth
            and test audio clarity before charging.
          </p>
        </div>
      )}

      <p className={`${compact ? 'mt-3' : 'mt-4'} text-xs text-slate-500 dark:text-slate-400`}>
        Tip: {activeConfig.volumeHint}. Keep the speaker pointing downward over a dry towel.
      </p>
    </div>
  );
};
