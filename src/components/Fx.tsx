'use client';

import { useEffect, useState } from 'react';

/** Scroll progress bar + reveal-on-scroll for step sections.
 *  Progressive enhancement: without JS, everything stays visible. */
export default function Fx() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? h.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = Array.from(document.querySelectorAll('section[id]'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let observer: IntersectionObserver | null = null;
    if (!reduced && 'IntersectionObserver' in window) {
      sections.forEach((s) => s.classList.add('fx-hidden'));
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('fx-in');
              observer?.unobserve(e.target);
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
      );
      sections.forEach((s) => observer!.observe(s));
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden
      className="fixed left-0 top-0 z-50 h-0.5 bg-sage transition-[width] duration-150"
      style={{ width: `${progress * 100}%` }}
    />
  );
}
