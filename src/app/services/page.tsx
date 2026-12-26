import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmployerCta from '@/components/EmployerCta';
import { getIndustries, getServices } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Manpower Recruitment, Placement & Payroll Services',
  description:
    'Pan-India Manpower Recruitment, Placement Services, and Payroll Services — supporting white-collar, blue-collar, and permanent hiring from RJHITANSH Consultancies Private Limited.',
  alternates: { canonical: '/services' },
};

export default async function ServicesPage() {
  const [services, industries] = await Promise.all([getServices(), getIndustries()]);
  const hrServices = services.filter((s) => s.vertical === 'hr' && s.status === 'published');
  const activeIndustries = industries.filter((i) => i.status === 'published');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="Services" />
          <span className="eyebrow">Our Services</span>
          <h1>Manpower, placement &amp; payroll services</h1>
          <p>
            End-to-end manpower recruitment, placement services across white-collar, blue-collar
            &amp; permanent roles, and structured payroll services for organisations across India.
          </p>
        </div>
      </section>

      <section className="section section--light" id="hiring">
        <div className="container">
          <div className="grid-2">
            <article className="vertical-card vertical-card--forest">
              <div className="vertical-card__media">
                <picture>
                  <source srcSet="/images/service-hr-interview.webp" type="image/webp" />
                  <img
                    src="/images/service-hr-interview.jpg"
                    alt="HR recruitment interview connecting talent with an employer"
                    width={1200}
                    height={675}
                  />
                </picture>
              </div>
              <div className="vertical-card__body">
                <span className="vertical-card__kicker" style={{ marginBottom: 10 }}>
                  01 &mdash; Recruitment &amp; Talent
                </span>
                <h3>Manpower &amp; Placement Services</h3>
                <p style={{ color: 'rgba(255,255,255,0.82)' }}>
                  Complete Pan-India recruitment and placement support spanning executive search,
                  volume hiring, and white-collar, blue-collar &amp; permanent roles.
                </p>
                <div className="vertical-card__action">
                  <Link className="btn btn--gold" href="/services/hr-recruitment-solutions">
                    Explore more
                  </Link>
                </div>
              </div>
            </article>

            <article className="vertical-card vertical-card--light" id="payroll">
              <div className="vertical-card__media">
                <picture>
                  <source srcSet="/images/services-consulting.webp" type="image/webp" />
                  <img
                    src="/images/services-consulting.jpg"
                    alt="Modern corporate office suite supporting payroll management"
                    width={1344}
                    height={756}
                  />
                </picture>
              </div>
              <div className="vertical-card__body">
                <span className="vertical-card__kicker" style={{ marginBottom: 10 }}>
                  02 &mdash; Payroll Services
                </span>
                <h3>Payroll Services</h3>
                <p>
                  Accurate monthly payroll processing, attendance-linked pay coordination, payslip
                  generation, and statutory compliance administration for your workforce across India.
                </p>
                <div className="vertical-card__action">
                  <Link className="btn btn--primary" href="/for-employers">
                    Request Payroll Support
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Core Offerings</span>
          <h2 style={{ marginBottom: 28 }}>Every HR service we deliver</h2>
          <div className="grid-3">
            {hrServices.map((item) => (
              <div
                className="card"
                key={item.id}
                style={{ borderTop: '3px solid var(--color-gold-action)', padding: '24px' }}
              >
                <h3 style={{ marginBottom: 8 }}>{item.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeIndustries.length > 0 && (
        <section className="section section--light">
          <div className="container">
            <span className="eyebrow">Industries We Serve</span>
            <h2 style={{ marginBottom: 28 }}>Sectors we hire across</h2>
            <div className="grid-4">
              {activeIndustries.map((ind) => (
                <div className="industry-card" key={ind.id}>
                  <h3>{ind.name}</h3>
                  {ind.summary && <p>{ind.summary}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <EmployerCta />
    </>
  );
}
