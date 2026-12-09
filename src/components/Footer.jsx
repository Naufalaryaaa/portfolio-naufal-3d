import React from 'react';

export default function Footer() {
  return (
    <footer className="py-8 px-6 md:px-16 max-w-7xl mx-auto border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
      <p>
        Designed &amp; Developed by{' '}
        <span className="text-[#0E1730] font-semibold">Naufal Arya Putra</span>
      </p>
      <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  );
}
