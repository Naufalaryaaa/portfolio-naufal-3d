import React, { useEffect, useState } from 'react';

const BOOT_STAGES = [
  { threshold: 0, label: 'Initializing 3D workspace' },
  { threshold: 35, label: 'Loading interactive scene' },
  { threshold: 72, label: 'Preparing projects & stack' },
  { threshold: 100, label: 'Ready to explore' },
];

function getStageLabel(progress) {
  let active = BOOT_STAGES[0].label;
  for (const stage of BOOT_STAGES) {
    if (progress >= stage.threshold) active = stage.label;
  }
  return active;
}

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // 'loading' | 'ready' | 'exit' | 'done'

  useEffect(() => {
    let current = 0;
    let exitTimer;
    let doneTimer;

    const interval = setInterval(() => {
      const step = current < 68 ? 6 + Math.random() * 8 : 3 + Math.random() * 5;
      current = Math.min(100, current + step);
      setProgress(Math.round(current));

      if (current >= 100) {
        clearInterval(interval);
        setPhase('ready');
        exitTimer = setTimeout(() => {
          setPhase('exit');
          if (onComplete) onComplete();
        }, 320);
        doneTimer = setTimeout(() => {
          setPhase('done');
        }, 1020);
      }
    }, 52);

    return () => {
      clearInterval(interval);
      if (exitTimer) clearTimeout(exitTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  const isExiting = phase === 'exit';
  const isReady = phase === 'ready' || isExiting;
  const ringRadius = 54;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeOffset = ringCircumference * (1 - progress / 100);
  const stageLabel = getStageLabel(progress);

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden select-none ${
        isExiting ? 'pointer-events-none' : ''
      }`}
      aria-hidden={isExiting}
    >
      {/* Top & Bottom Split Curtain Panels */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-[#F7F9FC] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isExiting ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(rgba(14, 23, 48, 0.08) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
      </div>
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#F7F9FC] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isExiting ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(rgba(14, 23, 48, 0.08) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
      </div>

      {/* Subtle Center Seam Line during split */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-1/2 h-px bg-slate-200/80 transition-opacity duration-300 ${
          isExiting ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Foreground Content Layer */}
      <div
        className={`relative z-10 h-full w-full flex flex-col justify-between px-6 sm:px-10 md:px-14 py-6 sm:py-8 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isExiting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        }`}
      >
        {/* Top Metadata Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0E1730]">
              NAUFAL<span className="text-[#3E6FF4]">.</span>
            </span>
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-slate-300" />
            <span className="hidden sm:inline-block text-xs font-medium text-slate-400">
              Software Engineer
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono tracking-[0.14em] text-slate-400 uppercase">
            <span
              className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                isReady ? 'bg-emerald-500' : 'bg-[#3E6FF4] animate-pulse'
              }`}
            />
            <span>Bandung, ID</span>
          </div>
        </div>

        {/* Center Geometric Monogram & Live Stage */}
        <div className="relative flex flex-col items-center justify-center text-center my-auto">
          {/* Soft ambient radial glow (GPU-friendly) */}
          <div
            className="pointer-events-none absolute w-[420px] h-[420px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(62,111,244,0.12) 0%, rgba(56,189,248,0.06) 42%, rgba(247,249,252,0) 70%)',
            }}
            aria-hidden="true"
          />

          {/* Framed Architectural Emblem */}
          <div className="relative flex items-center justify-center w-36 h-36 sm:w-40 sm:h-40">
            {/* Corner L-brackets echoing the What I Do blueprint aesthetic */}
            <span className="pointer-events-none absolute -top-2 -left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-slate-300/80" />
            <span className="pointer-events-none absolute -top-2 -right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-slate-300/80" />
            <span className="pointer-events-none absolute -bottom-2 -left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-slate-300/80" />
            <span className="pointer-events-none absolute -bottom-2 -right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-slate-300/80" />

            {/* Outer slowly orbiting dashed ring */}
            <svg
              className="absolute inset-0 w-full h-full animate-loader-orbit"
              viewBox="0 0 140 140"
              aria-hidden="true"
            >
              <circle
                cx="70"
                cy="70"
                r="64"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="1"
                strokeDasharray="3 7"
              />
            </svg>

            {/* Progress Ring */}
            <svg
              className="absolute inset-0 w-full h-full -rotate-90"
              viewBox="0 0 140 140"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="loaderRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3E6FF4" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>
              <circle
                cx="70"
                cy="70"
                r={ringRadius}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="2.5"
              />
              <circle
                cx="70"
                cy="70"
                r={ringRadius}
                fill="none"
                stroke="url(#loaderRingGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={strokeOffset}
                className="transition-[stroke-dashoffset] duration-150 ease-out"
              />
            </svg>

            {/* Center Monogram */}
            <div
              className={`relative z-10 flex items-baseline justify-center transition-transform duration-300 ${
                isReady ? 'scale-105' : 'scale-100'
              }`}
            >
              <span className="font-display text-4xl sm:text-[2.75rem] font-bold tracking-tight text-[#0E1730]">
                N
              </span>
              <span className="font-display text-4xl sm:text-[2.75rem] font-bold text-[#3E6FF4]">
                .
              </span>
            </div>
          </div>

          {/* Identity & Status Stage */}
          <div className="mt-7 space-y-2">
            <p className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#0E1730]">
              Naufal Arya Putra
            </p>
            <p className="font-mono text-xs sm:text-[13px] text-slate-500 tracking-wide h-5">
              {stageLabel}
              {!isReady && <span className="inline-block ml-0.5 animate-pulse">_</span>}
            </p>
          </div>
        </div>

        {/* Bottom Architectural Progress Footer */}
        <div className="w-full max-w-5xl mx-auto">
          <div className="flex items-end justify-between mb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
              {isReady ? 'Workspace Ready' : 'Booting Portfolio'}
            </span>
            <div className="flex items-baseline gap-1 font-display tabular-nums">
              <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0E1730]">
                {String(progress).padStart(2, '0')}
              </span>
              <span className="text-sm font-semibold text-[#3E6FF4]">%</span>
            </div>
          </div>

          <div className="w-full h-[2px] bg-slate-200/90 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#3E6FF4] via-blue-500 to-sky-400 transition-[width] duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
