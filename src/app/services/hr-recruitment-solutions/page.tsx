import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getServices } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Manpower Recruitment, Placement & Payroll Services',
  description:
    'Pan-India Manpower Recruitment, Placement Services, and Payroll Services covering white-collar, blue-collar, and permanent hiring.',
  alternates: { canonical: '/services/hr-recruitment-solutions' },
};

export default async function HrRecruitmentPage() {
  const items = (await getServices()).filter((s) => s.vertical === 'hr' && s.status === 'published');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            current="Manpower & Placement"
            trail={[{ label: 'Services', href: '/services' }]}
          />
          <span className="eyebrow">Pan-India Hiring</span>
          <h1>Manpower Recruitment, Placement &amp; Payroll Services</h1>
          <p>
            End-to-end hiring across India covering white-collar and blue-collar roles, permanent
            placement, and dependable payroll services.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split" style={{ marginBottom: 56 }}>
            <div className="prose">
              <h2>Clear role briefs, Pan-India coordination</h2>
              <p>
                Every hiring mandate begins with the organisation’s role requirements, working
                context, and practical expectations. Exact service scope, sourcing channels, and
                deliverables are confirmed directly with each organisation across India.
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

          <div id="hiring-brief" style={{ marginBottom: 56 }}>
            <span className="eyebrow">Hiring Scope Brief</span>
            <h2 style={{ marginBottom: 12 }}>White-collar &amp; blue-collar hiring across India</h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '64ch', marginBottom: 28 }}>
              We tailor sourcing, screening, and interview coordination based on role complexity,
              team structure, and hiring urgency for organisations Pan India.
            </p>
            <div className="grid-2">
              <article className="mv-card mv-card--dark">
                <span className="mv-card__pill">01 · White-Collar Hiring</span>
                <h3>Corporate, IT, Functional &amp; Management Roles</h3>
                <p>
                  Targeted recruitment for office-based, professional, and leadership roles —
                  spanning IT &amp; Non-IT, finance, accounts, sales, marketing, HR, banking,
                  administration, and managerial positions. Includes role briefing, focused
                  sourcing, competency screening, and structured interview coordination.
                </p>
              </article>
              <article className="mv-card mv-card--white">
                <span className="mv-card__pill">02 · Blue-Collar Hiring</span>
                <h3>Operational, Technical, Industrial &amp; Field Roles</h3>
                <p>
                  Dependable volume and skilled hiring for manufacturing plants, shop-floor
                  teams, technicians, logistics &amp; warehousing, hospitality, housekeeping,
                  retail floor, and field operations. Includes availability checks, trade and
                  readiness screening, and rapid onboarding coordination across locations in India.
                </p>
              </article>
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
