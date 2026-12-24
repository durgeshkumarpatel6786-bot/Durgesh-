import React, { useEffect, useRef } from 'react';

interface WaveformCanvasProps {
  analyser: AnalyserNode | null;
  active: boolean;
  frequency?: number;
  variant?: 'wave' | 'bars';
  height?: number;
  theme?: 'light' | 'dark';
}

export const WaveformCanvas: React.FC<WaveformCanvasProps> = ({
  analyser,
  active,
  frequency = 165,
  variant = 'wave',
  height = 112,
  theme = 'light',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    let frameId = 0;
    let phase = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(200, Math.round(rect.width));
      const h = height;

      if (canvas.width !== width * dpr || canvas.height !== h * dpr) {
        canvas.width = width * dpr;
        canvas.height = h * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, h);

      const strokeColor = active
        ? theme === 'dark'
          ? '#60A5FA'
          : '#0B57D0'
        : theme === 'dark'
        ? '#334155'
        : '#CBD5E1';

      // Subtle horizontal baseline
      ctx.strokeStyle = theme === 'dark' ? 'rgba(148,163,184,0.16)' : 'rgba(100,116,139,0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(width, h / 2);
      ctx.stroke();

      if (variant === 'bars' && analyser && active) {
        const bufferLen = analyser.frequencyBinCount;
        const data = new Uint8Array(bufferLen);
        analyser.getByteFrequencyData(data);
        const barCount = 40;
        const step = Math.max(1, Math.floor(bufferLen / barCount));
        const barWidth = width / barCount - 3;

        ctx.fillStyle = strokeColor;
        for (let i = 0; i < barCount; i++) {
          const val = data[i * step] / 255;
          const barH = Math.max(4, val * (h - 14));
          const x = i * (barWidth + 3) + 1.5;
          const y = h - barH - 4;
          ctx.beginPath();
          ctx.roundRect(x, y, Math.max(2, barWidth), barH, 3);
          ctx.fill();
        }
      } else {
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = active ? 2.5 : 1.5;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.beginPath();

        if (analyser && active) {
          const bufferLen = analyser.fftSize;
          const data = new Uint8Array(bufferLen);
          analyser.getByteTimeDomainData(data);

          let maxDev = 0;
          for (let i = 0; i < bufferLen; i++) {
            const dev = Math.abs(data[i] - 128);
            if (dev > maxDev) maxDev = dev;
          }

          if (maxDev > 2) {
            const slice = width / (bufferLen - 1);
            for (let i = 0; i < bufferLen; i++) {
              const v = (data[i] - 128) / 128;
              const y = h / 2 + v * (h * 0.42);
              const x = i * slice;
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
          } else {
            // Smooth fallback visual driven by target frequency when Web Audio runs in silent headless environment
            const cycles = Math.max(2, Math.min(18, Math.log10(frequency + 10) * 4.2));
            for (let x = 0; x <= width; x += 2) {
              const norm = x / width;
              const env = Math.sin(norm * Math.PI);
              const y = h / 2 + Math.sin(norm * Math.PI * 2 * cycles - phase) * (h * 0.32) * env;
              if (x === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
          }
        } else {
          const cycles = 3.5;
          for (let x = 0; x <= width; x += 3) {
            const norm = x / width;
            const env = Math.sin(norm * Math.PI);
            const y = h / 2 + Math.sin(norm * Math.PI * 2 * cycles) * 6 * env;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      ctx.restore();

      if (active) {
        phase += 0.14;
        frameId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    const handleResize = () => {
      if (!active) draw();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [analyser, active, frequency, variant, height, theme]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="waveform-canvas"
      data-active={active ? 'true' : 'false'}
      style={{ height: `${height}px` }}
      className="w-full block rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800"
      aria-label={active ? `Active audio waveform at ${Math.round(frequency)} hertz` : 'Idle audio waveform preview'}
    />
  );
};
