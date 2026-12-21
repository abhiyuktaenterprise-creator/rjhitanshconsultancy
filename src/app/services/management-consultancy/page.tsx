import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getServices } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Management Consultancy',
  description: 'Practical business guidance, management insights, and growth-oriented consulting.',
  alternates: { canonical: '/services/management-consultancy' },
};

export default async function ManagementConsultancyPage() {
  const items = (await getServices()).filter(
    (s) => s.vertical === 'management' && s.status === 'published'
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            current="Management Consultancy"
            trail={[{ label: 'Services', href: '/services' }]}
          />
          <span className="eyebrow">Primary MOA Vertical</span>
          <h1>Management Consultancy</h1>
          <p>
            Supporting organisations through practical business guidance, management insights and
            growth-oriented consulting.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split" style={{ marginBottom: 48 }}>
            <div className="prose">
              <h2>Approach &amp; Scope</h2>
              <p>
                Every engagement begins with understanding your organisational context, commercial
                objectives, and operational realities. Recommendations are practical, transparent,
                and tailored to dependable execution.
              </p>
              <div style={{ marginTop: 24 }}>
                <Link className="btn btn--primary" href="/contact-us">
                  Discuss Advisory Needs
                </Link>
              </div>
            </div>
            <div className="about-media">
              <picture>
                <source srcSet="/images/services-consulting.webp" type="image/webp" />
                <img
                  src="/images/services-consulting.jpg"
                  alt="Architectural office corridor with brushed brass louvers and stone detailing"
                  width={1344}
                  height={756}
                />
              </picture>
            </div>
          </div>

          {items.length > 0 ? (
            <>
              <span className="eyebrow">Approved Offerings</span>
              <h2 style={{ marginBottom: 24 }}>Focus Areas</h2>
              <div className="grid-2">
                {items.map((item) => (
                  <div className="card" key={item.id}>
                    <h3>{item.title}</h3>
                    <p style={{ color: 'var(--color-text-muted)' }}>{item.summary}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <h3>Detailed Service Modules Pending Publication</h3>
              <p>
                Specific advisory modules remain in Draft inside the Admin Console until formally
                approved by the business owner.
              </p>
              <Link className="btn btn--outline" href="/contact-us">
                Request More Information
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
