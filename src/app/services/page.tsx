import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmployerCta from '@/components/EmployerCta';
import { getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore Management Consultancy and HR & Recruitment Solutions.',
  alternates: { canonical: '/services' },
};

export default async function ServicesPage() {
  const settings = await getSettings();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="Services" />
          <span className="eyebrow">What We Do</span>
          <h1>Consultancy &amp; People Solutions</h1>
          <p>
            Structured around Management Consultancy as our primary object under the company MOA.
            Additional proposed offerings remain configurable pending business-owner approval.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="grid-2">
            <article className="card service-card">
              <div className="service-card__index">01 &mdash; PRIMARY VERTICAL</div>
              <h2>Management Consultancy</h2>
              <p>
                Supporting organisations through practical business guidance, management insights
                and growth-oriented consulting.
              </p>
              <div className="service-card__footer">
                <Link className="btn btn--primary btn--sm" href="/services/management-consultancy">
                  View Vertical
                </Link>
                <span className="status-note">MOA Primary Object</span>
              </div>
            </article>

            <article className="card service-card service-card--secondary">
              <div className="service-card__index">02 &mdash; PEOPLE VERTICAL</div>
              <h2>HR &amp; Recruitment Solutions</h2>
              <p>
                People-focused solutions designed to support talent discovery and organisational
                hiring needs.
              </p>
              <div className="service-card__footer">
                <Link className="btn btn--outline btn--sm" href="/services/hr-recruitment-solutions">
                  View Vertical
                </Link>
                {!settings.hrVerticalApproved && (
                  <span className="status-note">Subject to Approval</span>
                )}
              </div>
            </article>
          </div>
        </div>
      </section>

      <EmployerCta />
    </>
  );
}
