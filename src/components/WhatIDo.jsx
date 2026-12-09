import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  {
    id: 'develop',
    title: 'DEVELOP',
    subtitle: 'Full-Stack Web Apps & Interactive Dashboards',
    description:
      'Engineering responsive frontend interfaces with React.js, Tailwind CSS, and JavaScript (ES6), seamlessly connected to fast, clean RESTful APIs built with Golang (Gin) and Python (FastAPI).',
    skills: [
      'React.js',
      'Tailwind CSS',
      'JavaScript (ES6)',
      'Golang',
      'Gin',
      'RESTful APIs',
      'HTML & CSS',
      'SQL',
    ],
  },
  {
    id: 'security',
    title: 'SYSTEMS & SECURITY',
    subtitle: 'Browser Extensions, Monitoring & Automation',
    description:
      'Building security & privacy analysis tools with Chrome Extension API (Manifest V3), containerized backend services with Docker, real-time storage telemetry, and interactive data tools with Python & Streamlit.',
    skills: [
      'Python',
      'FastAPI',
      'Chrome Extension API (MV3)',
      'Docker',
      'Web Security',
      'Streamlit',
      'C / C++',
      'Git & GitHub',
    ],
  },
];

function CornerBrackets({ active }) {
  const color = active ? 'border-[#3E6FF4]' : 'border-slate-400/70';
  return (
    <>
      <span
        className={`pointer-events-none absolute -top-[1px] -left-[1px] w-3.5 h-3.5 border-t-2 border-l-2 transition-colors duration-300 ${color}`}
        aria-hidden="true"
      />
      <span
        className={`pointer-events-none absolute -top-[1px] -right-[1px] w-3.5 h-3.5 border-t-2 border-r-2 transition-colors duration-300 ${color}`}
        aria-hidden="true"
      />
      <span
        className={`pointer-events-none absolute -bottom-[1px] -left-[1px] w-3.5 h-3.5 border-b-2 border-l-2 transition-colors duration-300 ${color}`}
        aria-hidden="true"
      />
      <span
        className={`pointer-events-none absolute -bottom-[1px] -right-[1px] w-3.5 h-3.5 border-b-2 border-r-2 transition-colors duration-300 ${color}`}
        aria-hidden="true"
      />
    </>
  );
}

export default function WhatIDo() {
  const [active, setActive] = useState('develop');
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.what-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="what-i-do"
      ref={sectionRef}
      className="relative z-20 min-h-screen flex items-center py-24 md:py-32 px-6 md:px-14 lg:px-16 max-w-[84rem] mx-auto"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left editorial heading (leaves middle-left clear for the 3D desk & character) */}
        <div className="lg:col-span-3 what-reveal">
          <p className="text-xs tracking-[0.28em] text-[#3E6FF4] font-semibold mb-3">
            EXPERTISE
          </p>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-[4.2rem] font-bold leading-[0.94] text-[#0E1730]">
            WHAT
            <br />
            I <span className="text-[#3E6FF4]">DO</span>
          </h2>
        </div>

        {/* Right Architectural Dashed-Border Accordion Boxes */}
        <div className="lg:col-start-7 lg:col-span-6 flex flex-col gap-5 lg:min-h-[460px] what-reveal">
          {capabilities.map((cap) => {
            const isOpen = active === cap.id;
            return (
              <div
                key={cap.id}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActive(cap.id)}
                onClick={() => setActive(cap.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActive(cap.id);
                  }
                }}
                className={`relative cursor-pointer p-6 md:p-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? 'lg:flex-[1.55] bg-white/95 shadow-xl shadow-blue-900/5'
                    : 'lg:flex-[0.65] bg-white/90 hover:bg-white'
                }`}
              >
                <svg
                  className={`pointer-events-none absolute inset-0 w-full h-full ${
                    isOpen ? 'dashed-border-active' : ''
                  }`}
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <rect
                    x="1"
                    y="1"
                    width="calc(100% - 2px)"
                    height="calc(100% - 2px)"
                    fill="none"
                    stroke={isOpen ? '#3E6FF4' : '#CBD5E1'}
                    strokeWidth="1.5"
                    strokeDasharray="7 7"
                    className="transition-colors duration-300"
                  />
                </svg>

                <CornerBrackets active={isOpen} />

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1730]">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-[#3E6FF4] font-medium mt-1">{cap.subtitle}</p>
                  </div>
                  <span
                    className={`w-9 h-9 shrink-0 rounded-full border flex items-center justify-center text-base font-medium transition-all duration-300 ${
                      isOpen
                        ? 'border-[#3E6FF4] bg-blue-50 text-[#3E6FF4] rotate-45'
                        : 'border-slate-300 text-slate-400'
                    }`}
                  >
                    +
                  </span>
                </div>

                <div
                  className={`relative z-10 grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100 mt-5'
                      : 'grid-rows-[0fr] opacity-0 mt-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-slate-600 text-sm md:text-[15px] leading-relaxed">
                      {cap.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-dashed border-slate-200">
                      <p className="text-[11px] tracking-[0.22em] text-slate-400 font-semibold uppercase mb-3">
                        Skillset &amp; Tools
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {cap.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 text-xs font-medium rounded-full border border-blue-100 bg-blue-50/85 text-[#1E3A8A]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
