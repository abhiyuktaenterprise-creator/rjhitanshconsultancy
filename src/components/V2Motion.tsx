'use client';

import { useEffect } from 'react';

export default function V2Motion() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.v2-page [data-v2-reveal]'));
    if (els.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    );

    els.forEach((el) => observer.observe(el));

    // Safety fallback so nothing ever stays faded out
    const timer = window.setTimeout(() => {
      els.forEach((el) => el.classList.add('is-visible'));
    }, 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
