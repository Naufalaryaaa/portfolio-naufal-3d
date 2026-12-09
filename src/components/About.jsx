import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const INTERESTS = [
  'Software Engineering',
  'Full-Stack Development',
  'Backend Systems',
  'Web Application Security',
  'Mobile Development',
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-stagger',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.11,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-20 min-h-screen flex items-center py-24 md:py-32 px-6 md:px-14 lg:px-16 max-w-[84rem] mx-auto"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Mobile portrait badge (desktop leaves left 4 columns clear for the 3D character) */}
        <div className="lg:hidden flex items-center gap-4 about-stagger">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-md shrink-0">
            <img
              src="/assets/naufal.png"
              alt="Naufal Arya Putra"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs tracking-[0.25em] text-[#3E6FF4] font-semibold">
              ABOUT ME
            </p>
            <p className="font-display text-lg font-bold text-[#0E1730] mt-0.5">
              Naufal Arya Putra, S.Kom.
            </p>
            <p className="text-xs text-slate-500">Bandung, West Java</p>
          </div>
        </div>

        {/* Spacious, comfortable-to-read editorial card (no heavy backdrop-blur over live WebGL for 60fps!) */}
        <div className="lg:col-start-5 lg:col-span-8 bg-white/95 p-8 sm:p-10 lg:p-12 rounded-3xl border border-slate-200/85 shadow-sm">
          <p className="about-stagger text-xs tracking-[0.28em] text-[#3E6FF4] font-semibold mb-4">
            ABOUT ME
          </p>

          <h2 className="about-stagger font-display text-2xl sm:text-3xl lg:text-[2rem] font-semibold leading-[1.3] text-[#0E1730]">
            Software Engineer &amp;{' '}
            <span className="text-[#3E6FF4]">BINUS University</span> Computer Science graduate.
          </h2>

          <p className="about-stagger mt-5 text-slate-600 text-[15px] md:text-[17px] leading-[1.78]">
            I build reliable full-stack web platforms, scalable backend APIs, and practical web
            security tools. As a Full-Stack Software Engineer Intern at{' '}
            <span className="font-semibold text-[#0E1730]">PT Pindad (Persero)</span>, I developed
            a real-time Data Center Monitoring System using React.js, Tailwind CSS, and Golang
            (Gin). For my thesis, I created a Chrome Manifest V3 extension backed by Python &amp;
            FastAPI to analyze website security, trackers, and phishing risks.
          </p>

          {/* Interests */}
          <div className="about-stagger mt-6 flex flex-wrap gap-2">
            {INTERESTS.map((interest) => (
              <span
                key={interest}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-blue-50/85 text-[#1E3A8A] border border-blue-100"
              >
                {interest}
              </span>
            ))}
          </div>

          {/* Spacious 3-Column Biodata Row */}
          <div className="about-stagger mt-8 pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 font-semibold">
                Location
              </p>
              <p className="text-sm md:text-[15px] font-semibold text-[#0E1730] mt-1">
                Bandung, West Java
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 font-semibold">
                Education
              </p>
              <p className="text-sm md:text-[15px] font-semibold text-[#0E1730] mt-1">
                BINUS University &bull; S.Kom.
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 font-semibold">
                Languages
              </p>
              <p className="text-sm md:text-[15px] font-semibold text-[#0E1730] mt-1">
                Indonesian &amp; English
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
