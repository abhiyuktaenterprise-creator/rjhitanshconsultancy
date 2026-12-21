import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import JobCard from '@/components/JobCard';
import { getPublishedJobs, getSettings } from '@/lib/store';
import './v2.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Version 2 — Management Consultancy',
  description:
    'Explore management consultancy services from RJHITANSH Consultancies Private Limited. Connect with our team to discuss your organisation’s business needs.',
  alternates: { canonical: '/version-2' },
};

const VALUE_STRIP = [
  {
    label: 'Practical business thinking',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
  },
  {
    label: 'Clear recommendations',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    label: 'Collaborative approach',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: 'Focus on agreed priorities',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
] as const;

const APPROACH = [
  ['01', 'Understand', 'Learn the business context, constraints, and the core challenge to address.', 'Output: Discovery summary'],
  ['02', 'Assess', 'Review the current situation, priorities, and key operational questions.', 'Output: Agreed scope'],
  ['03', 'Recommend', 'Present practical options and a structured action plan for consideration.', 'Output: Action options'],
  ['04', 'Support', 'Help your organisation move thoughtfully through agreed next steps.', 'Output: Follow-through review'],
] as const;

export default async function VersionTwoPage() {
  const [settings, jobs] = await Promise.all([getSettings(), getPublishedJobs()]);
  const latestJobs = jobs.slice(0, 4);

  return (
    <div className="v2-page">
      {/* Slim Preview & Anchor Navigation Bar */}
      <div className="v2-indicator">
        <div className="v2-container v2-indicator__inner">
          <span>
            <strong>Version 2</strong> &mdash; Editorial Consulting Layout
          </span>
          <div className="v2-indicator__nav">
            <a href="#v2-about">About</a>
            <a href="#v2-services">Services</a>
            <a href="#v2-approach">Approach</a>
            <a href="#v2-opportunities">Careers</a>
            <a href="#v2-contact">Contact</a>
            <Link className="v2-indicator__switch" href="/">
              Version 1 (Home) &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* 1. Full-Bleed Editorial Hero with Executive Photography & Index Card */}
      <section className="v2-hero">
        <picture>
          <source srcSet="/images/hero-consulting-team.webp" type="image/webp" />
          <img
            className="v2-hero__img"
            src="/images/hero-consulting-team.jpg"
            alt="Senior consultants discussing business strategy around a walnut boardroom table"
            width={1152}
            height={864}
            fetchPriority="high"
          />
        </picture>
        <div className="v2-hero__scrim" aria-hidden="true" />
        <div className="v2-container">
          <div className="v2-hero__grid">
            <div>
              <span className="v2-eyebrow">Management Consultancy</span>
              <h1 className="v2-hero__title">Build a stronger business with clearer direction.</h1>
              <p className="v2-hero__lead">
                Practical business consulting to help organisations improve decisions, strengthen
                operations and move forward with confidence.
              </p>
              <div className="v2-hero__actions">
                <a className="v2-btn v2-btn--light" href="#v2-contact">
                  Discuss Your Business
                </a>
                <a className="v2-btn v2-btn--outline-light" href="#v2-services">
                  Explore Our Services
                </a>
              </div>
            </div>

            <aside className="v2-hero-card" aria-label="Corporate profile summary">
              <div className="v2-hero-card__row">
                <span>Primary Focus</span>
                <strong>Management Consultancy</strong>
              </div>
              <div className="v2-hero-card__row">
                <span>Registered Office</span>
                <strong>Sanganer, Jaipur, Rajasthan</strong>
              </div>
              <div className="v2-hero-card__row">
                <span>CIN</span>
                <strong>{settings.cin}</strong>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Precision Icon Value Strip */}
      <section className="v2-value-strip" aria-label="Core approach highlights">
        <div className="v2-container">
          <div className="v2-value-strip__grid">
            {VALUE_STRIP.map((item) => (
              <div className="v2-value-strip__item" key={item.label}>
                <span className="v2-value-strip__icon">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About */}
      <section className="v2-section" id="v2-about">
        <div className="container v2-container">
          <div className="v2-about">
            <div className="v2-about__visual">
              <div className="v2-about__img">
                <picture>
                  <source srcSet="/images/about-collaboration.webp" type="image/webp" />
                  <img
                    src="/images/about-collaboration.jpg"
                    alt="Senior advisor discussing strategy notes with a business leader"
                    width={1152}
                    height={864}
                    loading="lazy"
                  />
                </picture>
              </div>
              <div className="v2-about__caption">
                <span>Jaipur, Rajasthan</span>
                <span>{settings.cin}</span>
              </div>
            </div>
            <div>
              <span className="v2-eyebrow">About RJHITANSH</span>
              <h2 className="v2-h2">A thoughtful partner for better business decisions.</h2>
              <p>
                {settings.companyName} focuses on management consultancy—working alongside
                leadership teams to clarify priorities, examine operational realities, and identify
                practical next steps.
              </p>
              <p>
                Every engagement is framed around clear scope, calm communication, and mutual
                accountability—without generic templates or exaggerated claims.
              </p>
              <div style={{ marginTop: 28 }}>
                <Link className="v2-btn v2-btn--outline" href="/about-us">
                  More About Us &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Editorial Principle Manifesto */}
      <section className="v2-manifesto" aria-label="Consulting philosophy">
        <div className="v2-container">
          <div className="v2-manifesto__inner">
            <p className="v2-manifesto__quote">
              &ldquo;Clear strategy is rarely loud. It begins with asking the right questions,
              agreeing honest scope, and moving forward with discipline.&rdquo;
            </p>
            <div className="v2-manifesto__rule" aria-hidden="true" />
            <div className="v2-manifesto__cite">{settings.companyName}</div>
          </div>
        </div>
      </section>

      {/* 5. Visually Differentiated Services Showcase */}
      <section className="v2-section" id="v2-services">
        <div className="v2-container">
          <span className="v2-eyebrow">Services</span>
          <h2 className="v2-h2">Focused advisory pillars</h2>
          <p className="v2-sub">
            Structured around management consultancy as our primary object, with people-focused
            advisory scoped individually upon confirmation.
          </p>

          <div className="v2-services-grid">
            <article className="v2-service-card v2-service-card--forest">
              <div className="v2-service-card__media">
                <picture>
                  <source srcSet="/images/services-consulting.webp" type="image/webp" />
                  <img
                    src="/images/services-consulting.jpg"
                    alt="Modern corporate corridor and glass executive suite"
                    width={1344}
                    height={756}
                    loading="lazy"
                  />
                </picture>
              </div>
              <div className="v2-service-card__body">
                <span className="v2-service-card__kicker">01 &mdash; Primary Pillar</span>
                <h3>Management Consultancy</h3>
                <p>
                  Practical advisory support helping organisations clarify strategy, strengthen
                  operations, and make better-informed management decisions.
                </p>
                <ul className="v2-service-list">
                  <li>Business strategy and planning</li>
                  <li>Process and operational improvement</li>
                  <li>Organisation and management advisory</li>
                  <li>Business performance review</li>
                </ul>
                <Link className="v2-service-link" href="/services/management-consultancy">
                  Explore Service &rarr;
                </Link>
              </div>
            </article>

            <article className="v2-service-card v2-service-card--white">
              <div className="v2-service-card__media">
                <picture>
                  <source srcSet="/images/service-hr-interview.webp" type="image/webp" />
                  <img
                    src="/images/service-hr-interview.jpg"
                    alt="Warm corporate interview discussion between two professionals"
                    width={1200}
                    height={675}
                    loading="lazy"
                  />
                </picture>
              </div>
              <div className="v2-service-card__body">
                <span className="v2-service-card__kicker">02 &mdash; People Pillar</span>
                <h3>HR &amp; Recruitment</h3>
                <p>
                  Measured people-focused guidance tailored around role clarity, hiring briefs, and
                  workforce alignment where formally confirmed.
                </p>
                <ul className="v2-service-list">
                  <li>Recruitment support</li>
                  <li>Talent acquisition</li>
                  <li>Workforce planning</li>
                  <li>HR advisory</li>
                </ul>
                <Link className="v2-service-link" href="/services/hr-recruitment-solutions">
                  Explore Service &rarr;
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 6. Approach (4 Steps with Deliverable Tags) */}
      <section className="v2-section v2-section--ivory" id="v2-approach">
        <div className="v2-container">
          <span className="v2-eyebrow">Our Approach</span>
          <h2 className="v2-h2">Four deliberate steps</h2>
          <p className="v2-sub">
            A calm, transparent rhythm from initial briefing to practical action.
          </p>

          <div className="v2-approach-grid">
            {APPROACH.map(([num, title, desc, out]) => (
              <div className="v2-step" key={num}>
                <div className="v2-step__num">{num}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <div className="v2-step__out">{out}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Latest Opportunities */}
      <section className="v2-section" id="v2-opportunities">
        <div className="v2-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="v2-eyebrow">Careers</span>
              <h2 className="v2-h2" style={{ marginBottom: 0 }}>Latest opportunities</h2>
            </div>
            <Link className="v2-service-link" href="/careers" style={{ marginTop: 0, color: 'var(--v2-forest)' }}>
              View All Jobs &rarr;
            </Link>
          </div>

          {latestJobs.length > 0 ? (
            <div className="grid-2" style={{ marginTop: '2.25rem' }}>
              {latestJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="v2-jobs-empty" style={{ background: 'var(--v2-ivory)' }}>
              <p>
                There are no current openings. You can still share your profile for future
                opportunities.
              </p>
              <Link className="v2-btn v2-btn--primary" href="/submit-resume">
                Submit Your Resume
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 8. Employer CTA Band */}
      <section className="v2-section v2-section--forest">
        <div className="v2-container">
          <div className="v2-cta">
            <div>
              <span className="v2-eyebrow">Organisations</span>
              <h2>Looking for the right support for your organisation?</h2>
              <p className="v2-sub">
                Tell us about your requirement and our team will respond to discuss an appropriate
                scope.
              </p>
            </div>
            <Link className="v2-btn v2-btn--light" href="/for-employers">
              Send an Enquiry
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Contact Section */}
      <section className="v2-section" id="v2-contact">
        <div className="v2-container">
          <span className="v2-eyebrow">Contact</span>
          <h2 className="v2-h2">Talk to Our Team</h2>
          <p className="v2-sub">
            Share your business enquiry, consultancy question, or organisational requirement below.
          </p>

          <div className="v2-contact-grid">
            <div className="v2-contact-panel">
              <div>
                <h3>Direct Office</h3>
                <p style={{ color: 'rgba(255,255,255,0.76)', fontSize: '0.95rem', margin: 0 }}>
                  Every enquiry is reviewed carefully and handled with discretion.
                </p>
              </div>
              <div className="v2-contact-meta">
                <div>
                  <strong>Entity</strong>
                  <p>{settings.companyName}</p>
                </div>
                <div>
                  <strong>Registered Office</strong>
                  <p>{settings.address}</p>
                </div>
                <div>
                  <strong>CIN</strong>
                  <p style={{ fontVariantNumeric: 'tabular-nums' }}>{settings.cin}</p>
                </div>
                {settings.contactEmail && (
                  <div>
                    <strong>Email</strong>
                    <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
                  </div>
                )}
                {settings.contactPhone && (
                  <div>
                    <strong>Phone</strong>
                    <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}>
                      {settings.contactPhone}
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="v2-contact-card">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
