import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmployerCta from '@/components/EmployerCta';
import { getIndustries, getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Manpower Recruitment Services Pan India',
  description:
    'Pan-India manpower recruitment covering executive search, volume hiring, and IT & non-IT staffing across white-collar and blue-collar roles.',
  alternates: { canonical: '/services/manpower-recruitment' },
};

const SOLUTIONS = [
  {
    title: 'Executive & Leadership Search',
    desc: 'Discreet, mandate-led search for senior managers, department heads, and business-critical specialists across India.',
  },
  {
    title: 'IT & Non-IT Recruitment',
    desc: 'Dedicated sourcing pipelines for software, digital, finance, sales, HR, banking, and core functional roles.',
  },
  {
    title: 'Volume & Multi-Location Hiring',
    desc: 'Structured campaigns for rapid plant, store, branch, warehouse, and field-team ramp-ups across multiple cities.',
  },
  {
    title: 'Permanent & Full-Time Staffing',
    desc: 'Thorough screening on role readiness, stability, and cultural alignment to build dependable long-term teams.',
  },
] as const;

export default async function ManpowerRecruitmentPage() {
  const [settings, industries] = await Promise.all([getSettings(), getIndustries()]);
  const confirmed = settings.showIndustries ? industries.filter((i) => i.status === 'published') : [];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            current="Manpower Recruitment"
            trail={[{ label: 'Services', href: '/services' }]}
          />
          <span className="eyebrow">Pan-India Hiring</span>
          <h1>Manpower Recruitment Services</h1>
          <p>
            End-to-end manpower acquisition across India — tailored for executive search,
            volume hiring, and IT &amp; non-IT mandates across white-collar and blue-collar roles.
          </p>
          <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link className="btn btn--gold" href="/for-employers">
              Share a Hiring Brief
            </Link>
            <Link className="btn btn--outline-light" href="/services/placement-services">
              Placement Services
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split" style={{ marginBottom: 56 }}>
            <div className="prose">
              <span className="eyebrow">Structured Talent Acquisition</span>
              <h2>Right talent, screened before you interview</h2>
              <p>
                Every mandate starts with a structured briefing covering role outcomes, experience
                benchmarks, compensation bands, and location preferences. Instead of flooded inboxes,
                we send vetted, job-ready shortlists aligned to your hiring timeline.
              </p>
              <p>
                Whether you are filling a single specialist seat in Bengaluru or scaling an
                operations team across multiple states, our team coordinates sourcing, screening,
                interview scheduling, and offer follow-through end to end.
              </p>
            </div>
            <div className="about-media">
              <picture>
                <source srcSet="/images/services-consulting.webp" type="image/webp" />
                <img
                  src="/images/services-consulting.jpg"
                  alt="Modern corporate meeting suite supporting Pan-India manpower recruitment"
                  width={1344}
                  height={756}
                />
              </picture>
            </div>
          </div>

          <div id="hiring-brief" style={{ marginBottom: 56 }}>
            <span className="eyebrow">Hiring Scope Brief</span>
            <h2 style={{ marginBottom: 12 }}>White-collar &amp; blue-collar hiring across India</h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '64ch', marginBottom: 28 }}>
              We tailor sourcing channels, assessment depth, and turnaround cadence to match each
              role category and city.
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

          <span className="eyebrow">Capabilities</span>
          <h2 style={{ marginBottom: 28 }}>Recruitment formats we deliver</h2>
          <div className="grid-2" style={{ gap: 24 }}>
            {SOLUTIONS.map((item) => (
              <div className="card" key={item.title} style={{ borderTop: '3px solid var(--color-gold-action)' }}>
                <h3>{item.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {confirmed.length > 0 && (
        <section className="section section--light">
          <div className="container">
            <span className="eyebrow">Sector Coverage</span>
            <h2 style={{ marginBottom: 28 }}>Industries we recruit across</h2>
            <div className="grid-4">
              {confirmed.map((ind) => (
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
