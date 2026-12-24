import React, { useEffect, useState } from 'react';
import { Check, Play, RotateCcw, Square, X } from 'lucide-react';
import { sharedAudioEngine } from '../../utils/audioEngine';
import { WaveformCanvas } from '../WaveformCanvas';

interface HearingTestToolProps {
  theme: 'light' | 'dark';
}

const BANDS = [500, 1000, 2000, 4000, 8000, 10000, 12000, 14000, 16000, 18000];

export const HearingTestTool: React.FC<HearingTestToolProps> = ({ theme }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [results, setResults] = useState<Record<number, boolean>>({});
  const [done, setDone] = useState(false);

  const currentHz = BANDS[stepIndex];

  useEffect(() => {
    return () => {
      sharedAudioEngine.stop();
    };
  }, []);

  const playCurrent = () => {
    setPlaying(true);
    sharedAudioEngine.startTone({ frequency: currentHz, waveform: 'sine', volume: 0.35 });
  };

  const stop = () => {
    sharedAudioEngine.stop();
    setPlaying(false);
  };

  const recordAnswer = (heard: boolean) => {
    stop();
    const updated = { ...results, [currentHz]: heard };
    setResults(updated);
    if (stepIndex + 1 >= BANDS.length) {
      setDone(true);
    } else {
      setStepIndex(stepIndex + 1);
    }
  };

  const reset = () => {
    stop();
    setStepIndex(0);
    setResults({});
    setDone(false);
  };

  const heardBands = BANDS.filter((hz) => results[hz]);
  const highestHeard = heardBands.length > 0 ? Math.max(...heardBands) : null;

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
        Informational speaker and treble audibility check only — not a medical hearing exam. Set volume to 30–40% in a quiet room.
      </p>

      {!done ? (
        <>
          <div className="flex items-baseline justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Step {stepIndex + 1} of {BANDS.length}
              </p>
              <p className="font-mono tabular-nums text-4xl font-semibold text-slate-900 dark:text-white mt-1">
                {currentHz.toLocaleString()} <span className="text-lg font-medium text-slate-500">Hz</span>
              </p>
            </div>
            <div className="flex gap-1">
              {BANDS.map((hz, i) => (
                <span
                  key={hz}
                  className={`w-2.5 h-2.5 rounded-full ${
                    i === stepIndex
                      ? 'bg-[#0B57D0]'
                      : results[hz] === true
                      ? 'bg-emerald-500'
                      : results[hz] === false
                      ? 'bg-slate-400'
                      : 'bg-slate-200 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          <WaveformCanvas
            analyser={sharedAudioEngine.getAnalyser()}
            active={playing}
            frequency={currentHz}
            height={110}
            theme={theme}
          />

          <div className="flex flex-wrap gap-3">
            {!playing ? (
              <button
                type="button"
                onClick={playCurrent}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-xl cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" /> Play {currentHz.toLocaleString()} Hz
              </button>
            ) : (
              <button
                type="button"
                onClick={stop}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl cursor-pointer"
              >
                <Square className="w-4 h-4 fill-current" /> Stop Tone
              </button>
            )}
            <button
              type="button"
              onClick={() => recordAnswer(true)}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold rounded-xl border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 cursor-pointer"
            >
              <Check className="w-4 h-4" /> I hear it
            </button>
            <button
              type="button"
              onClick={() => recordAnswer(false)}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" /> Cannot hear
            </button>
          </div>
        </>
      ) : (
        <div className="space-y-5">
          <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <p className="text-xs font-medium text-slate-500">Highest clearly heard frequency</p>
            <p className="font-mono tabular-nums text-3xl font-semibold text-slate-900 dark:text-white mt-1">
              {highestHeard ? `${highestHeard.toLocaleString()} Hz` : 'No tones confirmed'}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
              Note that laptop speakers, phone micro-drivers, and Bluetooth codecs frequently roll off tones above 14,000 Hz.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {BANDS.map((hz) => (
              <div
                key={hz}
                className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-center"
              >
                <span className="block font-mono tabular-nums text-xs font-semibold text-slate-900 dark:text-white">
                  {hz.toLocaleString()} Hz
                </span>
                <span
                  className={`block text-[11px] mt-0.5 ${
                    results[hz]
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {results[hz] ? 'Audible' : 'Missed'}
                </span>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-xl cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Run Check Again
          </button>
        </div>
      )}
    </div>
  );
};
