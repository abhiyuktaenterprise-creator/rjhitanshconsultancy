import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container container--narrow" style={{ textAlign: 'center', paddingBlock: '4rem' }}>
        <span className="eyebrow">404</span>
        <h1>Page Not Found</h1>
        <p style={{ marginInline: 'auto', color: 'var(--color-text-muted)' }}>
          The page you are looking for may have moved or is currently unavailable.
        </p>
        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Link className="btn btn--primary" href="/">Return Home</Link>
          <Link className="btn btn--outline" href="/contact-us">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
