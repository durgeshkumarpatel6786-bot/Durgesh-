import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Play, Square, Trash2 } from 'lucide-react';
import { computeMicLevelPercent, formatDb } from '../../utils/audioLogic';
import { WaveformCanvas } from '../WaveformCanvas';

interface MicTestToolProps {
  theme: 'light' | 'dark';
}

export const MicTestTool: React.FC<MicTestToolProps> = ({ theme }) => {
  const [status, setStatus] = useState<'idle' | 'active' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [levelPct, setLevelPct] = useState(0);
  const [peakDb, setPeakDb] = useState('-60 dB');
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number>(0);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const cleanup = () => {
    window.cancelAnimationFrame(rafRef.current);
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (ctxRef.current) {
      void ctxRef.current.close();
      ctxRef.current = null;
    }
    analyserRef.current = null;
    setRecording(false);
    setLevelPct(0);
  };

  useEffect(() => {
    return () => {
      cleanup();
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const startMic = async () => {
    setErrorMsg(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatus('error');
      setErrorMsg('Your browser does not support microphone capture. Try Chrome, Safari, Edge, or Firefox on HTTPS.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);

      streamRef.current = stream;
      ctxRef.current = ctx;
      analyserRef.current = analyser;
      setStatus('active');

      const data = new Uint8Array(analyser.fftSize);
      const tick = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteTimeDomainData(data);
        let sumSq = 0;
        for (let i = 0; i < data.length; i++) {
          const centered = (data[i] - 128) / 128;
          sumSq += centered * centered;
        }
        const rms = Math.sqrt(sumSq / data.length);
        setLevelPct(computeMicLevelPercent(rms));
        setPeakDb(formatDb(rms));
        rafRef.current = window.requestAnimationFrame(tick);
      };
      tick();
    } catch {
      setStatus('error');
      setErrorMsg(
        'Microphone access was denied or no microphone was detected. Allow microphone permission in your browser settings and try again.'
      );
    }
  };

  const stopMic = () => {
    cleanup();
    setStatus('idle');
  };

  const toggleRecording = () => {
    if (!streamRef.current) return;
    if (recording && recorderRef.current) {
      recorderRef.current.stop();
      setRecording(false);
      return;
    }
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
    try {
      chunksRef.current = [];
      const recorder = new MediaRecorder(streamRef.current);
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        setAudioUrl(URL.createObjectURL(blob));
      };
      recorder.start();
      recorderRef.current = recorder;
      setRecording(true);
    } catch {
      setErrorMsg('Local clip recording is not supported in this browser.');
    }
  };

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Live Input Level</p>
          <p className="font-mono tabular-nums text-3xl font-semibold text-slate-900 dark:text-white mt-0.5">
            {peakDb}
          </p>
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {status === 'active' ? 'Microphone active locally' : 'Permission required · Zero uploads'}
        </span>
      </div>

      {/* Input Level Meter */}
      <div>
        <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-[#0B57D0] dark:bg-[#60A5FA] transition-[width] duration-75"
            style={{ width: `${levelPct}%` }}
          />
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-400">
          <span>-60 dB</span>
          <span>-24 dB</span>
          <span>-12 dB</span>
          <span>0 dB</span>
        </div>
      </div>

      <WaveformCanvas
        analyser={analyserRef.current}
        active={status === 'active'}
        frequency={220}
        height={118}
        theme={theme}
      />

      {errorMsg && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-sm text-red-800 dark:text-red-200"
        >
          {errorMsg}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        {status !== 'active' ? (
          <button
            type="button"
            onClick={() => void startMic()}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-xl transition-colors cursor-pointer"
          >
            <Mic className="w-4 h-4" />
            <span>Enable Microphone</span>
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={toggleRecording}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-xl transition-colors cursor-pointer"
            >
              {recording ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{recording ? 'Stop Recording' : 'Record Test Clip'}</span>
            </button>
            <button
              type="button"
              onClick={stopMic}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl transition-colors cursor-pointer"
            >
              <MicOff className="w-4 h-4" />
              <span>Stop Microphone</span>
            </button>
          </>
        )}
      </div>

      {audioUrl && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Recorded Local Test Clip
            </p>
            <button
              type="button"
              onClick={() => {
                URL.revokeObjectURL(audioUrl);
                setAudioUrl(null);
              }}
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-600 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear clip
            </button>
          </div>
          <audio controls src={audioUrl} className="w-full" />
        </div>
      )}
    </div>
  );
};
