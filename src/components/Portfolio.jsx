import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ShieldCheck, Database, Lock, Activity } from 'lucide-react';
import portfolio from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

function ProjectPreview({ project }) {
  if (project.imgUrl) {
    return (
      <img
        src={project.imgUrl}
        alt={project.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
      />
    );
  }

  // Stylized interactive-looking UI preview for PT Pindad Data Center Monitoring System
  if (project.mockupType === 'datacenter') {
    const bars = [38, 52, 47, 64, 59, 78, 72, 88, 84, 94];
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0E1730] via-[#172554] to-[#1E3A8A] p-5 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-[#3E6FF4]/30 blur-2xl" />
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-[#3E6FF4]/25 border border-blue-400/30 flex items-center justify-center text-sky-300">
              <Database className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-blue-200/80 font-semibold">
                PT Pindad DC Monitor
              </p>
              <p className="text-xs font-semibold text-white">SQL Storage Telemetry</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-[10px] font-semibold text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            LIVE
          </span>
        </div>

        {/* Mini Chart */}
        <div className="relative z-10 flex items-end gap-1.5 h-24 pt-3 px-1">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md bg-gradient-to-t from-[#3E6FF4] to-sky-300/90 group-hover:brightness-110 transition-all duration-500"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-blue-100/80 font-medium">
          <span className="inline-flex items-center gap-1">
            <Activity className="w-3 h-3 text-sky-300" /> Gin REST API
          </span>
          <span>Backup Sync: 99.8%</span>
        </div>
      </div>
    );
  }

  // Stylized UI preview for Web Security Guard (Chrome Extension MV3 + FastAPI)
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#EFF6FF] via-white to-[#E0F2FE] p-5 flex flex-col justify-between relative overflow-hidden border-b border-slate-100">
      <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-[#3E6FF4]/15 blur-2xl" />
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-[#3E6FF4] flex items-center justify-center text-white shadow-sm shadow-blue-500/30">
            <ShieldCheck className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#3E6FF4] font-bold">
              Chrome Manifest V3
            </p>
            <p className="text-xs font-bold text-[#0E1730]">Web Security Guard</p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-[#3E6FF4]">
          96 / 100
        </span>
      </div>

      {/* Security Check Indicators */}
      <div className="relative z-10 grid grid-cols-2 gap-2 my-3">
        {[
          { label: 'HTTPS / TLS', value: 'Verified' },
          { label: 'Trackers', value: '0 Blocked' },
          { label: 'Phishing Scan', value: 'Clean' },
          { label: 'FastAPI Engine', value: '24ms' },
        ].map((metric) => (
          <div
            key={metric.label}
            className="px-2.5 py-2 rounded-xl bg-white/90 border border-slate-200/80 shadow-xs"
          >
            <p className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">
              {metric.label}
            </p>
            <p className="text-xs font-bold text-[#0E1730] mt-0.5">{metric.value}</p>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] text-slate-500 font-medium">
        <span className="inline-flex items-center gap-1 text-[#3E6FF4] font-semibold">
          <Lock className="w-3 h-3" /> Rule-Based Risk Scoring
        </span>
        <span>Python &bull; FastAPI</span>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 120);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden py-20 md:py-0 md:min-h-screen md:flex md:flex-col md:justify-center border-t border-slate-200/70 bg-[#F7F9FC]"
    >
      {/* Header Row */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-16 mb-8 md:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.28em] text-[#3E6FF4] font-semibold mb-2">
            SELECTED PROJECTS
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#0E1730] leading-none">
            My <span className="text-[#3E6FF4]">Work</span>
          </h2>
        </div>

        <div className="flex flex-col md:items-end gap-2">
          <p className="text-slate-500 text-xs md:text-sm max-w-sm md:text-right">
            Scroll to explore internship platforms, thesis security tools, and full-stack builds.
          </p>
          {/* Desktop horizontal scroll progress bar */}
          <div className="hidden md:block w-44 h-1 rounded-full bg-slate-200 overflow-hidden">
            <div
              ref={progressBarRef}
              className="w-full h-full origin-left bg-gradient-to-r from-[#3E6FF4] to-sky-400"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>

      {/* Horizontal Showcase Rail (Pinned GSAP Horizontal Scroll on desktop, smooth swipe on mobile) */}
      <div className="w-full overflow-x-auto md:overflow-visible no-scrollbar">
        <div
          ref={trackRef}
          className="flex items-stretch gap-6 md:gap-0 px-6 md:px-16 w-max will-change-transform"
        >
          {portfolio.map((project, index) => (
            <article
              key={project.title}
              className="group relative w-[84vw] sm:w-[390px] md:w-[440px] lg:w-[470px] shrink-0 md:px-7 md:border-r md:first:border-l border-slate-200/80 flex flex-col justify-between"
            >
              {/* Top Meta: Giant Index + Title + Category */}
              <div className="mb-5">
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <span className="font-display text-4xl md:text-5xl font-bold text-[#0E1730]/15 group-hover:text-[#3E6FF4] transition-colors duration-300">
                    0{index + 1}
                  </span>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-[#0E1730] group-hover:bg-[#3E6FF4] group-hover:border-[#3E6FF4] group-hover:text-white group-hover:rotate-12 transition-all duration-300 shadow-xs"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3E6FF4]">
                  {project.category}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#0E1730] mt-1 group-hover:text-[#3E6FF4] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>

              {/* Interactive Visual Card */}
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="block rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-sm group-hover:shadow-xl group-hover:shadow-blue-900/10 group-hover:border-[#3E6FF4]/50 group-hover:-translate-y-1 transition-all duration-500"
              >
                <div className="h-52 sm:h-56 overflow-hidden bg-slate-100">
                  <ProjectPreview project={project} />
                </div>
              </a>

              {/* Tools & Features Strip */}
              <div className="mt-4 pt-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold mb-2">
                  Tools &amp; Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-white border border-slate-200/90 text-slate-600 group-hover:border-blue-200 group-hover:text-[#1E3A8A] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
