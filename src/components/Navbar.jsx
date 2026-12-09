import React, { useRef } from 'react';
import { FileDown } from 'lucide-react';

const CV_PATH = '/NAUFAL_ARYA_PUTRA_CV.pdf';

function HoverRollLink({ href, children, className = '', ...props }) {
  return (
    <a href={href} className={`hover-roll ${className}`} {...props}>
      <span className="hover-roll-inner">{children}</span>
      <span className="hover-roll-clone" aria-hidden="true">
        {children}
      </span>
    </a>
  );
}

function MagneticIcon({ href, label, children }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.35;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.35;
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      data-cursor="icons"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 hover:text-[#3E6FF4] transition-[transform,color] duration-200 ease-out"
    >
      {children}
    </a>
  );
}

export default function Navbar() {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between bg-[#F7F9FC]/95 border-b border-slate-200/60">
        <a
          href="#home"
          className="font-display text-lg font-bold tracking-wider text-[#0E1730] hover:text-[#3E6FF4] transition-colors"
        >
          NAUFAL<span className="text-[#3E6FF4]">.</span>
        </a>

        <HoverRollLink
          href="mailto:naufalaryaputra1203@gmail.com"
          className="hidden md:inline-flex text-xs font-medium tracking-[0.12em] text-slate-500"
        >
          naufalaryaputra1203@gmail.com
        </HoverRollLink>

        <nav className="flex items-center gap-6 md:gap-8 text-xs font-semibold tracking-[0.16em] text-slate-700">
          <HoverRollLink href="#about">ABOUT</HoverRollLink>
          <HoverRollLink href="#experience" className="hidden sm:inline-flex">
            CAREER
          </HoverRollLink>
          <HoverRollLink href="#work">WORK</HoverRollLink>
          <HoverRollLink href="#contact">CONTACT</HoverRollLink>
        </nav>
      </header>

      {/* Fixed Bottom-Left Magnetic Social Rail (Moncy.dev style) */}
      <div className="fixed bottom-8 left-5 md:left-8 z-40 hidden md:flex flex-col items-center gap-2.5">
        <MagneticIcon href="https://github.com/Naufalaryaaa" label="GitHub">
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
            <path d="M9 18c-4.51 2-5-2-7-2" />
          </svg>
        </MagneticIcon>

        <MagneticIcon href="https://www.linkedin.com/in/naufal-aryaputra" label="LinkedIn">
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect width="4" height="12" x="2" y="9" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        </MagneticIcon>

        <MagneticIcon href="https://www.instagram.com/nopalisasi" label="Instagram">
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
        </MagneticIcon>

        <MagneticIcon href="https://wa.me/6287816637573" label="WhatsApp">
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        </MagneticIcon>

        <span className="w-px h-10 bg-gradient-to-b from-slate-300 to-transparent mt-1" />
      </div>

      {/* Fixed Bottom-Right Resume Button */}
      <a
        href={CV_PATH}
        download="NAUFAL_ARYA_PUTRA_CV.pdf"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-8 right-6 md:right-10 z-40 hidden md:inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-semibold tracking-[0.16em] text-[#0E1730] hover:border-[#3E6FF4] hover:text-[#3E6FF4] hover:shadow-md hover:shadow-blue-500/10 transition-all group"
      >
        <span className="hover-roll">
          <span className="hover-roll-inner">RESUME</span>
          <span className="hover-roll-clone" aria-hidden="true">
            RESUME
          </span>
        </span>
        <FileDown className="w-4 h-4 text-[#3E6FF4] group-hover:translate-y-0.5 transition-transform" />
      </a>
    </>
  );
}
