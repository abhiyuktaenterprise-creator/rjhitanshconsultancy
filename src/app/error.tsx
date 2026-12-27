'use client';

import Link from 'next/link';

export default function RouteError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="section">
      <div className="container container--narrow" style={{ textAlign: 'center', paddingBlock: '4rem' }}>
        <span className="eyebrow">Something Went Wrong</span>
        <h1>We couldn’t load this page</h1>
        <p style={{ marginInline: 'auto', color: 'var(--color-text-muted)' }}>
          A temporary issue interrupted loading. Please try again or return to the homepage.
        </p>
        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn--primary" onClick={reset}>
            Try Again
          </button>
          <Link className="btn btn--outline" href="/">
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
