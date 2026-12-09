import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail, Phone, FileDown, MapPin, GraduationCap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const socials = [
  { name: 'GitHub', href: 'https://github.com/Naufalaryaaa' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/naufal-aryaputra' },
  { name: 'Instagram', href: 'https://www.instagram.com/nopalisasi' },
  { name: 'WhatsApp', href: 'https://wa.me/6287816637573' },
];

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-16 max-w-7xl mx-auto border-t border-slate-200/80"
    >
      {/* Editorial Giant Header (Moncy.dev contact structure) */}
      <div className="contact-reveal mb-14 md:mb-16">
        <p className="text-xs tracking-[0.28em] text-[#3E6FF4] font-semibold mb-3">
          GET IN TOUCH
        </p>
        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#0E1730] leading-[0.98]">
          NAUFAL ARYA <span className="text-[#3E6FF4]">PUTRA</span>
        </h2>
      </div>

      {/* Moncy.dev 3-Column Editorial Contact Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
        {/* Column 1: Direct Contact & Education (NO GPA) */}
        <div className="contact-reveal md:col-span-5 space-y-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400 font-semibold mb-2">
              Email
            </p>
            <a
              href="mailto:naufalaryaputra1203@gmail.com"
              className="group inline-flex items-center gap-2 font-display text-lg sm:text-xl font-semibold text-[#0E1730] hover:text-[#3E6FF4] transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-[#3E6FF4] shrink-0" />
              <span>naufalaryaputra1203@gmail.com</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400 font-semibold mb-1.5">
                Phone
              </p>
              <a
                href="https://wa.me/6287816637573"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-[#3E6FF4] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#3E6FF4]" />
                <span>+62 878-1663-7573</span>
              </a>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400 font-semibold mb-1.5">
                Location
              </p>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
                <MapPin className="w-4 h-4 text-[#3E6FF4]" />
                <span>Bandung, West Java (40396)</span>
              </p>
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400 font-semibold mb-1.5">
              Education
            </p>
            <p className="inline-flex items-start gap-2 text-sm font-medium text-slate-700">
              <GraduationCap className="w-4 h-4 text-[#3E6FF4] mt-0.5 shrink-0" />
              <span>
                S.Kom. Computer Science – Software Engineering, BINUS University (2026)
              </span>
            </p>
          </div>
        </div>

        {/* Column 2: Social Links with Moncy-style Hover Arrow */}
        <div className="contact-reveal md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400 font-semibold mb-4">
            Social
          </p>
          <ul className="space-y-3">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 font-display text-lg font-semibold text-[#0E1730] hover:text-[#3E6FF4] transition-colors"
                >
                  <span className="hover-roll">
                    <span className="hover-roll-inner">{s.name}</span>
                    <span className="hover-roll-clone" aria-hidden="true">
                      {s.name}
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#3E6FF4] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: CTA & Credits */}
        <div className="contact-reveal md:col-span-4 bg-white p-6 md:p-7 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
          <p className="text-sm text-slate-600 leading-relaxed">
            Open to Software Engineering, Full-Stack, Backend, and Web Security opportunities or
            collaborations.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:naufalaryaputra1203@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3E6FF4] text-white text-sm font-medium shadow-md shadow-blue-500/20 hover:bg-[#2F5BE0] hover:-translate-y-0.5 transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Email Me</span>
            </a>
            <a
              href="/NAUFAL_ARYA_PUTRA_CV.pdf"
              download="NAUFAL_ARYA_PUTRA_CV.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F7F9FC] border border-slate-200 text-[#0E1730] text-sm font-medium hover:border-[#3E6FF4] hover:text-[#3E6FF4] transition-all"
            >
              <FileDown className="w-4 h-4 text-[#3E6FF4]" />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
