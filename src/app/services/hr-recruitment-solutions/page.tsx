import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getServices, getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'HR & Recruitment Solutions',
  description: 'People-focused solutions designed to support talent discovery and organisational hiring needs.',
  alternates: { canonical: '/services/hr-recruitment-solutions' },
};

export default async function HrRecruitmentPage() {
  const [settings, allServices] = await Promise.all([getSettings(), getServices()]);
  const items = allServices.filter((s) => s.vertical === 'hr' && s.status === 'published');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            current="HR & Recruitment Solutions"
            trail={[{ label: 'Services', href: '/services' }]}
          />
          <span className="eyebrow">People Vertical</span>
          <h1>HR &amp; Recruitment Solutions</h1>
          <p>
            People-focused solutions designed to support talent discovery and organisational hiring
            needs.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {!settings.hrVerticalApproved && (
            <div className="draft-banner">
              Governance Note: Detailed HR, recruitment, and staffing service offerings remain
              unpublished and subject to formal company review and MOA approval before activation.
            </div>
          )}

          <div className="about-split" style={{ marginBottom: 48 }}>
            <div className="prose">
              <h2>People-Focused Perspective</h2>
              <p>
                Where approved by engagement scope, our people vertical supports employers in
                clarifying role requirements and connecting thoughtfully with suitable talent.
              </p>
              <div style={{ marginTop: 24 }}>
                <Link className="btn btn--primary" href="/for-employers">
                  Submit Hiring Requirement
                </Link>
              </div>
            </div>
            <div className="about-media">
              <picture>
                <source srcSet="/images/service-hr-interview.webp" type="image/webp" />
                <img
                  src="/images/service-hr-interview.jpg"
                  alt="Warm corporate recruitment interview conversation"
                  width={1200}
                  height={675}
                />
              </picture>
            </div>
          </div>

          {items.length > 0 && settings.hrVerticalApproved ? (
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
              <h3>Proposed Offerings Unpublished Pending Approval</h3>
              <p>
                Talent sourcing, recruitment support, candidate screening, and staffing modules stay
                in Draft until explicitly enabled in the Admin Console.
              </p>
              <Link className="btn btn--outline" href="/for-employers">
                Share a Requirement
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
