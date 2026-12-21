import Link from 'next/link';
import ContactSection from '@/components/ContactSection';
import EmployerCta from '@/components/EmployerCta';
import JobCard from '@/components/JobCard';
import Reveal from '@/components/Reveal';
import { getIndustries, getPublishedJobs, getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

const VALUES = [
  [
    '01',
    'Professional Approach',
    'Structured communication, documented scope, and respectful corporate conduct in every interaction.',
  ],
  [
    '02',
    'Business-focused Solutions',
    'Practical recommendations grounded in real organisational priorities rather than generic templates.',
  ],
  [
    '03',
    'People-oriented Thinking',
    'Recognising that lasting business performance depends on aligned teams and thoughtful talent decisions.',
  ],
  [
    '04',
    'Commitment to Quality',
    'Disciplined attention to detail, confidentiality, and dependable follow-through across engagements.',
  ],
] as const;

export default async function HomePage() {
  const [settings, allJobs, allIndustries] = await Promise.all([
    getSettings(),
    getPublishedJobs(),
    getIndustries(),
  ]);

  const latestJobs = allJobs.slice(0, 4);
  const confirmedIndustries = settings.showIndustries
    ? allIndustries.filter((i) => i.status === 'published')
    : [];

  return (
    <>
      {/* 1. Hero */}
      <section className="hero">
        <picture>
          <source srcSet="/images/hero-office.webp" type="image/webp" />
          <img
            className="hero__media"
            src="/images/hero-office.jpg"
            alt="Modern corporate boardroom with deep forest-green architectural stone and brushed brass detailing"
            width={1344}
            height={756}
            fetchPriority="high"
          />
        </picture>
        <div className="hero__scrim" aria-hidden="true" />
        <div className="container">
          <div className="hero__content">
            <span className="eyebrow">Management &amp; People Advisory</span>
            <h1 className="hero__title">
              Building Better Businesses. Connecting the Right People.
            </h1>
            <p className="hero__lead">
              Practical consultancy and people-focused solutions designed to support business
              growth and organisational success.
            </p>
            <div className="hero__actions">
              <Link className="btn btn--gold" href="/services">
                Explore Our Services
              </Link>
              <Link className="btn btn--outline-light" href="/careers">
                Explore Opportunities
              </Link>
            </div>
            <div className="hero__meta-bar">
              <div>
                <strong>Entity</strong>
                {settings.companyName}
              </div>
              <div>
                <strong>Registered Office</strong>
                Sanganer, Jaipur, Rajasthan
              </div>
              <div>
                <strong>CIN</strong>
                {settings.cin}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About */}
      <section className="section" id="about">
        <div className="container">
          <Reveal className="about-split">
            <div>
              <span className="eyebrow">About Us</span>
              <h2>Your Partner in Business Growth</h2>
              <p style={{ fontSize: 'var(--text-lead)', color: 'var(--color-text-muted)' }}>
                RJHITANSH Consultancies Private Limited is a Jaipur-based corporate consultancy
                guided by a practical, business-first mindset and a deep respect for people and
                organisational clarity.
              </p>
              <p style={{ color: 'var(--color-text-muted)' }}>
                We focus on thoughtful advisory, structured thinking, and transparent
                engagement—supporting organisations as they strengthen management decisions, align
                operations, and plan for sustainable progress.
              </p>

              <div className="mvv-stack">
                <div className="mvv-item">
                  <h3>Mission</h3>
                  <p>
                    To deliver grounded, dependable consultancy support that helps businesses
                    navigate operational priorities with clarity and professionalism.
                  </p>
                </div>
                <div className="mvv-item">
                  <h3>Vision</h3>
                  <p>
                    To be recognised as a trusted corporate partner known for integrity, thoughtful
                    business guidance, and people-oriented thinking.
                  </p>
                </div>
                <div className="mvv-item">
                  <h3>Core Values</h3>
                  <p>
                    Integrity in advice · Clarity in execution · Respect for people · Commitment to
                    consistent quality.
                  </p>
                </div>
              </div>

              <div style={{ marginTop: 28 }}>
                <Link className="text-link" href="/about-us">
                  Read our corporate profile <span className="arrow" aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            <div className="about-media">
              <picture>
                <source srcSet="/images/about-architecture.webp" type="image/webp" />
                <img
                  src="/images/about-architecture.jpg"
                  alt="Sunlit executive consulting room with oak conference table and forest-green chairs"
                  width={1152}
                  height={864}
                  loading="lazy"
                />
              </picture>
              <div className="about-caption">
                <span>Jaipur, Rajasthan</span>
                <span>{settings.cin}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section section--light" id="services">
        <div className="container">
          <Reveal className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">Our Services</span>
              <h2>Two Focused Verticals</h2>
              <p>
                Management Consultancy is our primary object under the company MOA. Service scopes
                remain configurable and subject to formal business engagement approval.
              </p>
            </div>
            <Link className="text-link" href="/services">
              View Services Overview <span className="arrow" aria-hidden="true">&rarr;</span>
            </Link>
          </Reveal>

          <div className="grid-2">
            <Reveal>
              <article className="card service-card">
                <div className="service-card__index">01 &mdash; PRIMARY VERTICAL</div>
                <h3>Management Consultancy</h3>
                <p>
                  Supporting organisations through practical business guidance, management insights
                  and growth-oriented consulting.
                </p>
                <div className="service-card__footer">
                  <Link className="text-link" href="/services/management-consultancy">
                    Explore vertical <span className="arrow" aria-hidden="true">&rarr;</span>
                  </Link>
                  <span className="status-note">MOA Primary Object</span>
                </div>
              </article>
            </Reveal>

            <Reveal>
              <article className="card service-card service-card--secondary">
                <div className="service-card__index">02 &mdash; PEOPLE VERTICAL</div>
                <h3>HR &amp; Recruitment Solutions</h3>
                <p>
                  People-focused solutions designed to support talent discovery and organisational
                  hiring needs.
                </p>
                <div className="service-card__footer">
                  <Link className="text-link" href="/services/hr-recruitment-solutions">
                    Explore vertical <span className="arrow" aria-hidden="true">&rarr;</span>
                  </Link>
                  {!settings.hrVerticalApproved && (
                    <span className="status-note">Scope Subject to Approval</span>
                  )}
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="section" id="why-us">
        <div className="container">
          <Reveal className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">Why Choose Us</span>
              <h2>Principles That Guide Our Work</h2>
            </div>
          </Reveal>
          <Reveal className="grid-4">
            {VALUES.map(([num, title, desc]) => (
              <div className="value-cell" key={num}>
                <span className="value-cell__num">{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 5. Industries */}
      <section className="section section--light" id="industries">
        <div className="container">
          <Reveal className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">Industries</span>
              <h2>Industry Categories</h2>
              <p>
                Industry focus areas are managed directly by our team and published only once
                formally confirmed.
              </p>
            </div>
            <Link className="text-link" href="/industries">
              View Industries <span className="arrow" aria-hidden="true">&rarr;</span>
            </Link>
          </Reveal>

          {confirmedIndustries.length > 0 ? (
            <Reveal
              className="grid-4"
            >
              {confirmedIndustries.map((ind) => (
                <div className="value-cell" key={ind.id}>
                  <h3>{ind.name}</h3>
                  {ind.summary && <p>{ind.summary}</p>}
                </div>
              ))}
            </Reveal>
          ) : (
            <Reveal className="empty-state">
              <h3>Industry Coverage Under Configuration</h3>
              <p>
                Only confirmed industry categories are displayed publicly. Reach out to discuss how
                our consultancy approach applies to your sector.
              </p>
              <Link className="btn btn--outline" href="/contact-us">
                Discuss Your Sector
              </Link>
            </Reveal>
          )}
        </div>
      </section>

      {/* 6. Latest Jobs */}
      <section className="section" id="latest-jobs">
        <div className="container">
          <Reveal className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">Careers</span>
              <h2>Latest Job Opportunities</h2>
            </div>
            <Link className="text-link" href="/careers">
              View All Jobs <span className="arrow" aria-hidden="true">&rarr;</span>
            </Link>
          </Reveal>

          {latestJobs.length > 0 ? (
            <Reveal className="grid-2">
              {latestJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </Reveal>
          ) : (
            <Reveal className="empty-state">
              <h3>No Open Positions Published Right Now</h3>
              <p>
                There are currently no active vacancies matching your selection. You are welcome to
                submit your resume for future consideration.
              </p>
              <Link className="btn btn--primary" href="/submit-resume">
                Submit Your Resume
              </Link>
            </Reveal>
          )}
        </div>
      </section>

      {/* 7. Employer CTA */}
      <EmployerCta />

      {/* 8. Contact */}
      <ContactSection settings={settings} />
    </>
  );
}
