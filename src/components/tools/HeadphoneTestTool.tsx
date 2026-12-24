import React, { useEffect, useRef, useState } from 'react';
import { Play, Square, Volume2 } from 'lucide-react';
import { sharedAudioEngine } from '../../utils/audioEngine';
import { WaveformCanvas } from '../WaveformCanvas';

interface HeadphoneTestToolProps {
  theme: 'light' | 'dark';
}

export const HeadphoneTestTool: React.FC<HeadphoneTestToolProps> = ({ theme }) => {
  const [volume, setVolume] = useState(0.35);
  const [activeTest, setActiveTest] = useState<string | null>(null);
  const [sweepHz, setSweepHz] = useState(250);
  const timerRef = useRef<number | null>(null);

  const stop = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    sharedAudioEngine.stop();
    setActiveTest(null);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      sharedAudioEngine.stop();
    };
  }, []);

  useEffect(() => {
    if (activeTest) sharedAudioEngine.setVolume(volume);
  }, [volume, activeTest]);

  const runSweep = () => {
    stop();
    const start = performance.now();
    setActiveTest('Driver Frequency Sweep');
    setSweepHz(80);
    sharedAudioEngine.startTone({ frequency: 80, waveform: 'sine', volume, pan: 0 });
    timerRef.current = window.setInterval(() => {
      const sec = (performance.now() - start) / 1000;
      if (sec >= 12) {
        stop();
        return;
      }
      const freq = Math.round(80 * Math.pow(100, sec / 12));
      setSweepHz(freq);
      sharedAudioEngine.setFrequency(freq);
    }, 80);
  };

  const runBassPulse = () => {
    stop();
    setActiveTest('Low-End Driver Match');
    setSweepHz(65);
    sharedAudioEngine.startTone({ frequency: 65, waveform: 'sine', volume, pan: 0, pulseRateHz: 1.5 });
  };

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/70 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
        Hearing safety reminder: keep volume below 50% while wearing in-ear monitors or earbuds.
      </div>

      <WaveformCanvas
        analyser={sharedAudioEngine.getAnalyser()}
        active={activeTest !== null}
        frequency={sweepHz}
        height={118}
        theme={theme}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => sharedAudioEngine.playChime('left', volume)}
          className="px-4 py-3 text-sm font-semibold rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white transition-colors cursor-pointer"
        >
          Left Ear Chime
        </button>
        <button
          type="button"
          onClick={() => sharedAudioEngine.playChime('right', volume)}
          className="px-4 py-3 text-sm font-semibold rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white transition-colors cursor-pointer"
        >
          Right Ear Chime
        </button>
        <button
          type="button"
          onClick={runSweep}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl bg-[#0B57D0] hover:bg-[#0842A0] text-white transition-colors cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" /> Driver Sweep
        </button>
        <button
          type="button"
          onClick={runBassPulse}
          className="px-4 py-3 text-sm font-semibold rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white transition-colors cursor-pointer"
        >
          Bass Pulse Check
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1">
          <label htmlFor="hp-vol" className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">
            <span className="inline-flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5" /> Safe Listening Level
            </span>
            <span className="font-mono tabular-nums">{Math.round(volume * 100)}%</span>
          </label>
          <input
            id="hp-vol"
            type="range"
            min={0.05}
            max={0.85}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full acoustic-slider"
          />
        </div>
        {activeTest && (
          <button
            type="button"
            onClick={stop}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 cursor-pointer shrink-0"
          >
            <Square className="w-3.5 h-3.5 fill-current" /> Stop ({sweepHz} Hz)
          </button>
        )}
      </div>
    </div>
  );
};
