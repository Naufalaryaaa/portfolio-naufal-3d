import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import timeline from '../data/timeline';

gsap.registerPlugin(ScrollTrigger);

export default function Timeline() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const fillRef = useRef(null);
  const cometRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll-scrubbed cobalt beam + glowing comet tip (Moncy.dev signature timeline)
      if (trackRef.current && fillRef.current && cometRef.current) {
        gsap.fromTo(
          fillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: trackRef.current,
              start: 'top 65%',
              end: 'bottom 68%',
              scrub: 0.45,
            },
          }
        );

        gsap.fromTo(
          cometRef.current,
          { top: '0%' },
          {
            top: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: trackRef.current,
              start: 'top 65%',
              end: 'bottom 68%',
              scrub: 0.45,
            },
          }
        );
      }

      // Reveal each milestone row smoothly on scroll
      gsap.utils.toArray('.career-row').forEach((row) => {
        gsap.fromTo(
          row,
          { y: 38, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 80%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 md:py-36 px-6 md:px-16 max-w-6xl mx-auto"
    >
      <div className="text-center mb-16 md:mb-24">
        <p className="text-xs tracking-[0.28em] text-[#3E6FF4] font-semibold mb-3">
          JOURNEY
        </p>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.06] text-[#0E1730]">
          My career <span className="text-[#3E6FF4]">&amp;</span>
          <br />
          experience
        </h2>
      </div>

      <div ref={trackRef} className="relative">
        {/* Background rail */}
        <div
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-slate-200/90 rounded-full"
          aria-hidden="true"
        />

        {/* Animated scroll-scrubbed cobalt glow line */}
        <div
          ref={fillRef}
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2.5px] -translate-x-1/2 origin-top bg-gradient-to-b from-[#3E6FF4] via-sky-400 to-[#3E6FF4] rounded-full shadow-[0_0_16px_rgba(62,111,244,0.45)]"
          style={{ transform: 'translateX(-50%) scaleY(0)' }}
          aria-hidden="true"
        />

        {/* Traveling glowing comet dot */}
        <div
          ref={cometRef}
          className="hidden md:block absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#3E6FF4] ring-4 ring-[#F7F9FC] timeline-comet z-10"
          style={{ top: '0%' }}
          aria-hidden="true"
        />

        <div className="space-y-14 md:space-y-20">
          {timeline.map((item, idx) => (
            <div
              key={idx}
              className="career-row relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              {/* Left side: Role, Organization & Duration */}
              <div className="md:col-span-5 md:text-right md:pr-10">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-[#3E6FF4] border border-blue-100 mb-2">
                  {item.category}
                </span>
                <h3 className="font-display text-xl md:text-2xl font-bold text-[#0E1730] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-slate-600 mt-1">
                  {item.organization}
                </p>
                <p className="text-xs text-[#3E6FF4] font-semibold mt-1">{item.duration}</p>
              </div>

              {/* Center Year marker */}
              <div className="md:col-span-2 flex md:flex-col items-center gap-3 md:gap-2">
                <span className="md:hidden w-3 h-3 rounded-full bg-[#3E6FF4] ring-4 ring-blue-100" />
                <span className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0E1730] bg-[#F7F9FC] px-3 py-1 rounded-xl">
                  {item.year}
                </span>
              </div>

              {/* Right side: Impact Details */}
              <div className="md:col-span-5 md:pl-10">
                <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-[#3E6FF4]/40 hover:shadow-md hover:shadow-blue-900/5 transition-all duration-300">
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                    {item.details}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
