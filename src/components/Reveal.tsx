'use client';

import { useEffect, useRef, useState } from 'react';

export default function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'pending' | 'visible'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setState('visible');
      return;
    }

    // Already in viewport -> stay crisp and visible immediately (no flash)
    if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
      setState('visible');
      return;
    }

    // Below viewport -> arm scroll reveal animation
    setState('pending');

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState('visible');
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    io.observe(el);

    const fallback = window.setTimeout(() => setState('visible'), 1600);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const cls =
    state === 'pending'
      ? ' is-pending'
      : state === 'visible'
        ? ' is-visible'
        : '';

  return (
    <div
      ref={ref}
      className={`reveal${cls}${className ? ` ${className}` : ''}`}
      style={delay > 0 ? ({ '--reveal-delay': `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
