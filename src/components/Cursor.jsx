import React, { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    // Only enable custom cursor on fine pointer devices (desktop)
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { x: mouse.x, y: mouse.y };
    let visible = false;
    let mode = 'default'; // 'default' | 'pointer' | 'icons' | 'disable'
    let lockedRect = null;

    const updateMode = (target) => {
      if (!target || !(target instanceof Element)) {
        mode = 'default';
        lockedRect = null;
        return;
      }

      const disableEl = target.closest('[data-cursor="disable"]');
      if (disableEl) {
        mode = 'disable';
        lockedRect = null;
        return;
      }

      const iconEl = target.closest('[data-cursor="icons"]');
      if (iconEl) {
        mode = 'icons';
        lockedRect = iconEl.getBoundingClientRect();
        return;
      }

      const interactiveEl = target.closest('a, button, [data-cursor="pointer"]');
      if (interactiveEl) {
        mode = 'pointer';
        lockedRect = null;
        return;
      }

      mode = 'default';
      lockedRect = null;
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!visible) {
        visible = true;
        ringPos.x = mouse.x;
        ringPos.y = mouse.y;
      }
      updateMode(e.target);
    };

    const onMouseLeave = () => {
      visible = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    let rafId;
    const render = () => {
      rafId = requestAnimationFrame(render);

      const targetX =
        mode === 'icons' && lockedRect
          ? lockedRect.left + lockedRect.width / 2
          : mouse.x;
      const targetY =
        mode === 'icons' && lockedRect
          ? lockedRect.top + lockedRect.height / 2
          : mouse.y;

      ringPos.x += (targetX - ringPos.x) * 0.16;
      ringPos.y += (targetY - ringPos.y) * 0.16;

      if (!visible || mode === 'disable') {
        dot.style.opacity = '0';
        ring.style.opacity = '0';
        return;
      }

      dot.style.opacity = mode === 'icons' ? '0' : '1';
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;

      ring.style.opacity = '1';
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;

      if (mode === 'icons' && lockedRect) {
        ring.style.width = `${Math.max(lockedRect.width + 12, 42)}px`;
        ring.style.height = `${Math.max(lockedRect.height + 12, 42)}px`;
        ring.style.borderRadius = '14px';
        ring.style.backgroundColor = 'rgba(62, 111, 244, 0.1)';
        ring.style.borderColor = 'rgba(62, 111, 244, 0.7)';
      } else if (mode === 'pointer') {
        ring.style.width = '50px';
        ring.style.height = '50px';
        ring.style.borderRadius = '9999px';
        ring.style.backgroundColor = 'rgba(62, 111, 244, 0.12)';
        ring.style.borderColor = 'rgba(62, 111, 244, 0.65)';
      } else {
        ring.style.width = '34px';
        ring.style.height = '34px';
        ring.style.borderRadius = '9999px';
        ring.style.backgroundColor = 'rgba(62, 111, 244, 0.04)';
        ring.style.borderColor = 'rgba(62, 111, 244, 0.35)';
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden md:block border transition-[width,height,border-radius,background-color,border-color,opacity] duration-200 ease-out"
        style={{
          width: 34,
          height: 34,
          borderRadius: 9999,
          opacity: 0,
          boxShadow: '0 0 24px rgba(62, 111, 244, 0.16)',
        }}
        aria-hidden="true"
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[91] hidden md:block w-2 h-2 rounded-full bg-[#3E6FF4] transition-opacity duration-150"
        style={{ opacity: 0 }}
        aria-hidden="true"
      />
    </>
  );
}
