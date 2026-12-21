import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmployerCta from '@/components/EmployerCta';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore Management Consultancy and HR & Recruitment Solutions from RJHITANSH Consultancies Private Limited.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="Services" />
          <span className="eyebrow">Our Services</span>
          <h1>Consultancy for business clarity and people needs</h1>
          <p>
            Management Consultancy forms our primary vertical, complemented by structured people
            and hiring support—with scope clearly agreed for each engagement.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="grid-2">
            <article className="vertical-card vertical-card--forest">
              <div className="vertical-card__media">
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
              <div className="vertical-card__body">
                <span className="vertical-card__kicker" style={{ marginBottom: 10 }}>
                  01 &mdash; Primary Vertical
                </span>
                <h3>Management Consultancy</h3>
                <p style={{ color: 'rgba(255,255,255,0.82)' }}>
                  Business direction and planning, organisation and role clarity, process review,
                  and practical implementation planning.
                </p>
                <div className="vertical-card__action">
                  <Link className="btn btn--gold" href="/services/management-consultancy">
                    Explore Management Consultancy
                  </Link>
                </div>
              </div>
            </article>

            <article className="vertical-card vertical-card--light">
              <div className="vertical-card__media">
                <picture>
                  <source srcSet="/images/service-hr-interview.webp" type="image/webp" />
                  <img
                    src="/images/service-hr-interview.jpg"
                    alt="Professional meeting between a hiring leader and a candidate"
                    width={1200}
                    height={675}
                  />
                </picture>
              </div>
              <div className="vertical-card__body">
                <span className="vertical-card__kicker" style={{ marginBottom: 10 }}>
                  02 &mdash; People Vertical
                </span>
                <h3>HR &amp; Recruitment Solutions</h3>
                <p>
                  Recruitment brief and role definition, candidate sourcing and shortlisting,
                  interview coordination, and HR process advisory.
                </p>
                <div className="vertical-card__action">
                  <Link className="btn btn--primary" href="/services/hr-recruitment-solutions">
                    Explore HR Solutions
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <EmployerCta />
    </>
  );
}
