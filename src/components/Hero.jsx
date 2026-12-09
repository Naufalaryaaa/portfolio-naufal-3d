import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FileDown } from 'lucide-react';

export default function Hero({ isLoaded = true }) {
  const heroRef = useRef(null);

  useEffect(() => {
    if (!isLoaded || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.09,
          ease: 'power3.out',
          delay: 0.12,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 md:px-16 pt-20"
    >
      {/* Zero-cost radial-gradient aura (replaces heavy GPU blur filter for buttery 60fps!) */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(62,111,244,0.13) 0%, rgba(125,211,252,0.08) 38%, rgba(247,249,252,0) 70%)',
        }}
        aria-hidden="true"
      />

      {/* Split Editorial Typography framing the 3D developer */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-60 md:gap-0 pointer-events-none">
        {/* Left Identity Block */}
        <div className="text-left">
          <p className="hero-reveal text-[#3E6FF4] text-base md:text-xl font-medium tracking-wide mb-2">
            Hello! I&apos;m
          </p>
          <h1 className="hero-reveal font-display text-5xl sm:text-6xl lg:text-[4.6rem] font-bold tracking-tight leading-[0.98] text-[#0E1730]">
            NAUFAL
            <br />
            <span className="text-[#3E6FF4]">ARYA</span>
            <span className="block text-3xl sm:text-4xl lg:text-5xl text-[#0E1730]/80 mt-1">
              PUTRA
            </span>
          </h1>
          <p className="hero-reveal mt-4 text-slate-500 text-sm md:text-base max-w-xs leading-relaxed">
            Bandung, West Java &bull; Crafting full-stack web apps, scalable APIs &amp; browser
            security tools.
          </p>
          <div className="hero-reveal mt-6 flex flex-wrap items-center gap-3 pointer-events-auto">
            <a
              href="/NAUFAL_ARYA_PUTRA_CV.pdf"
              download="NAUFAL_ARYA_PUTRA_CV.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3E6FF4] text-white text-sm font-medium shadow-md shadow-blue-500/20 hover:bg-[#2F5BE0] hover:-translate-y-0.5 transition-all"
            >
              <FileDown className="w-4 h-4" />
              <span>Download CV</span>
            </a>
            <a
              href="#work"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-white/90 border border-slate-200 text-[#0E1730] text-sm font-medium hover:border-[#3E6FF4] hover:text-[#3E6FF4] hover:-translate-y-0.5 transition-all"
            >
              View Work
            </a>
          </div>
        </div>

        {/* Right Alternating Role Block */}
        <div className="text-left md:text-right self-end md:self-center">
          <p className="hero-reveal text-slate-500 text-base md:text-xl font-medium tracking-wide mb-2">
            A Creative
          </p>

          <div className="hero-reveal">
            <div className="relative overflow-hidden h-[3rem] sm:h-[3.6rem] lg:h-[4.2rem] min-w-[270px] sm:min-w-[330px] lg:min-w-[390px]">
              <div className="role-swap-primary whitespace-nowrap font-display text-4xl sm:text-5xl lg:text-[3.7rem] font-bold tracking-tight leading-none text-[#0E1730]">
                SOFTWARE
              </div>
              <div
                className="role-swap-secondary absolute inset-0 whitespace-nowrap font-display text-4xl sm:text-5xl lg:text-[3.7rem] font-bold tracking-tight leading-none text-[#0E1730]"
                aria-hidden="true"
              >
                FULL-STACK
              </div>
            </div>

            <div className="relative overflow-hidden h-[2.8rem] sm:h-[3.3rem] lg:h-[3.9rem] mt-1 min-w-[270px] sm:min-w-[330px] lg:min-w-[390px]">
              <div className="role-swap-primary whitespace-nowrap font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-[#3E6FF4] to-sky-500">
                ENGINEER
              </div>
              <div
                className="role-swap-secondary absolute inset-0 whitespace-nowrap font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-[#3E6FF4] to-sky-500"
                aria-hidden="true"
              >
                DEVELOPER
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="hero-reveal absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[10px] font-semibold tracking-[0.28em] text-slate-400 hover:text-[#3E6FF4] transition-colors"
      >
        <span>SCROLL</span>
        <span className="w-px h-9 bg-gradient-to-b from-[#3E6FF4] via-sky-400 to-transparent" />
      </a>
    </section>
  );
}
