import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getServices } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Job Placement, HR Consultancy & Recruitment',
  description:
    'Job Placement & HR Consultancy, Talent Solutions, Blue-Collar Hiring, White-Collar Hiring, Permanent Hiring, and Payroll Management.',
  alternates: { canonical: '/services/hr-recruitment-solutions' },
};

export default async function HrRecruitmentPage() {
  const items = (await getServices()).filter((s) => s.vertical === 'hr');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            current="HR & Recruitment Solutions"
            trail={[{ label: 'Services', href: '/services' }]}
          />
          <span className="eyebrow">Core Focus</span>
          <h1>Job Placement, Hiring &amp; Payroll Solutions</h1>
          <p>
            Focused recruitment across blue-collar, white-collar, and permanent roles alongside
            dependable talent solutions and payroll management.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split" style={{ marginBottom: 56 }}>
            <div className="prose">
              <h2>Clear role briefs, respectful coordination</h2>
              <p>
                Every people-related discussion begins with the organisation’s role requirements,
                working context, and practical expectations. Exact service scope, sourcing
                channels, and deliverables are confirmed directly with each organisation.
              </p>
              <div style={{ marginTop: 24 }}>
                <Link className="btn btn--primary" href="/for-employers">
                  Discuss a Hiring or HR Need
                </Link>
              </div>
            </div>
            <div className="about-media">
              <picture>
                <source srcSet="/images/service-hr-interview.webp" type="image/webp" />
                <img
                  src="/images/service-hr-interview.jpg"
                  alt="Professional meeting between a hiring team member and a candidate"
                  width={1200}
                  height={675}
                />
              </picture>
            </div>
          </div>

          <span className="eyebrow">Complete HR Suite</span>
          <h2 style={{ marginBottom: 28 }}>Our core service areas</h2>
          <div className="grid-3">
            {items.map((item) => (
              <div className="card" key={item.id} style={{ borderTop: '2px solid var(--color-gold)' }}>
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
