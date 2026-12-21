import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getServices } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Management Consultancy',
  description:
    'Management consultancy for clearer business decisions, direction and planning, role clarity, and operating review.',
  alternates: { canonical: '/services/management-consultancy' },
};

export default async function ManagementConsultancyPage() {
  const items = (await getServices()).filter((s) => s.vertical === 'management');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            current="Management Consultancy"
            trail={[{ label: 'Services', href: '/services' }]}
          />
          <span className="eyebrow">Primary MOA Vertical</span>
          <h1>Management consultancy for clearer business decisions</h1>
          <p>
            A considered starting point for organisations reviewing priorities, operations, and
            direction.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split" style={{ marginBottom: 56 }}>
            <div className="prose">
              <h2>Understanding context before recommending action</h2>
              <p>
                RJHITANSH frames management consultancy around understanding an organisation’s
                context, clarifying the question to be addressed, and developing practical options
                for decision-makers.
              </p>
              <p>
                Final scope, deliverables, and implementation roles are agreed individually for
                each engagement.
              </p>
              <div style={{ marginTop: 24 }}>
                <Link className="btn btn--primary" href="/contact-us">
                  Discuss a Management Consultancy Need
                </Link>
              </div>
            </div>
            <div className="about-media">
              <picture>
                <source srcSet="/images/services-consulting.webp" type="image/webp" />
                <img
                  src="/images/services-consulting.jpg"
                  alt="Modern corporate corridor and executive glass meeting suite"
                  width={1344}
                  height={756}
                />
              </picture>
            </div>
          </div>

          <span className="eyebrow">Advisory Areas</span>
          <h2 style={{ marginBottom: 28 }}>Focus modules</h2>
          <div className="grid-2">
            {items.map((item) => (
              <div className="card" key={item.id} style={{ borderTop: '2px solid var(--color-forest)' }}>
                <h3>{item.title}</h3>
                <p style={{ color: 'var(--color-text-muted)' }}>{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
