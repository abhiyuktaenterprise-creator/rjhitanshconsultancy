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

    const toObserve: HTMLElement[] = [];
    for (const el of els) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('is-pending');
        toObserve.push(el);
      }
    }

    if (toObserve.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending');
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' },
    );

    toObserve.forEach((el) => observer.observe(el));

    const timer = window.setTimeout(() => {
      toObserve.forEach((el) => {
        el.classList.remove('is-pending');
        el.classList.add('is-visible');
      });
    }, 1600);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
