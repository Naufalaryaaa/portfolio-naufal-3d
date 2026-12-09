import React, { useEffect, useState } from 'react';

const MARQUEE_ITEMS = [
  'SOFTWARE ENGINEER',
  'FULL-STACK DEVELOPER',
  'WEB SECURITY',
  'BACKEND SYSTEMS',
  'INTERACTIVE 3D',
];

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // 'loading' | 'welcome' | 'exit' | 'done'

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      // Smooth accelerating-then-easing progress counter
      const step = current < 70 ? 7 + Math.random() * 8 : 3 + Math.random() * 5;
      current = Math.min(100, current + step);
      setProgress(Math.round(current));

      if (current >= 100) {
        clearInterval(interval);
        setPhase('welcome');
        setTimeout(() => {
          setPhase('exit');
          if (onComplete) onComplete();
        }, 380);
        setTimeout(() => {
          setPhase('done');
        }, 1050);
      }
    }, 55);

    return () => clearInterval(interval);
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#F7F9FC] flex flex-col justify-between overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'exit'
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
      aria-hidden={phase === 'exit'}
    >
      {/* Top Bar */}
      <div className="w-full px-6 md:px-12 py-6 flex items-center justify-between">
        <span className="font-display text-lg font-bold tracking-wider text-[#0E1730]">
          NAUFAL<span className="text-[#3E6FF4]">.</span>
        </span>
        <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-slate-400 uppercase">
          <span className="w-2 h-2 rounded-full bg-[#3E6FF4] animate-pulse" />
          <span>Bandung, ID</span>
        </div>
      </div>

      {/* Center Giant Marquee + Interactive Pill */}
      <div className="relative flex-1 flex flex-col items-center justify-center">
        {/* Soft radial cobalt aura */}
        <div
          className="pointer-events-none absolute w-[480px] h-[480px] rounded-full bg-[#3E6FF4]/10 blur-[120px]"
          aria-hidden="true"
        />

        {/* Background Infinite Marquee */}
        <div className="w-full overflow-hidden select-none opacity-80">
          <div className="animate-marquee whitespace-nowrap py-2">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`m1-${idx}`}
                className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight mx-6 text-stroke-ink"
              >
                {item} <span className="text-[#3E6FF4]/25 ml-6">/</span>
              </span>
            ))}
          </div>
          <div className="animate-marquee-reverse whitespace-nowrap py-2">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`m2-${idx}`}
                className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight mx-6 text-[#0E1730]/[0.05]"
              >
                {item} <span className="text-[#3E6FF4]/25 ml-6">&bull;</span>
              </span>
            ))}
          </div>
        </div>

        {/* Center Moncy-style Progress Capsule */}
        <div className="absolute z-10 flex flex-col items-center">
          <div
            className={`relative overflow-hidden rounded-full border bg-white/90 backdrop-blur-md shadow-xl shadow-blue-900/10 transition-all duration-500 ${
              phase === 'welcome'
                ? 'border-[#3E6FF4] px-10 py-4 scale-105'
                : 'border-slate-200 px-8 py-3.5'
            }`}
          >
            {/* Dynamic progress fill */}
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#3E6FF4]/15 to-sky-400/20 transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
            <div className="relative z-10 flex items-center gap-4">
              <span className="font-display text-sm sm:text-base font-bold tracking-[0.18em] text-[#0E1730] uppercase">
                {phase === 'welcome' ? 'Welcome' : 'Loading'}
              </span>
              <span className="w-px h-4 bg-slate-300" />
              <span className="font-display text-sm sm:text-base font-bold tabular-nums text-[#3E6FF4] min-w-[3.2ch] text-right">
                {progress}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Progress Line */}
      <div className="w-full px-6 md:px-12 pb-6">
        <div className="w-full h-[2px] bg-slate-200/80 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#3E6FF4] to-sky-400 transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
