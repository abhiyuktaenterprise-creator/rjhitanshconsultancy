'use client';

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', padding: '4rem 1.5rem', textAlign: 'center', background: '#f8f3ee', color: '#123b32' }}>
        <h1>Something went wrong</h1>
        <p style={{ color: '#525860', maxWidth: 480, margin: '0.75rem auto 1.5rem' }}>
          An unexpected error occurred. Please retry loading the site.
        </p>
        <button
          type="button"
          onClick={reset}
          style={{
            padding: '12px 24px',
            borderRadius: 8,
            border: 0,
            background: '#123b32',
            color: '#fff',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Reload Page
        </button>
      </body>
    </html>
  );
}
