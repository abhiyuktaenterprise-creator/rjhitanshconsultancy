import Link from 'next/link';
import ContactSection from '@/components/ContactSection';
import EmployerCta from '@/components/EmployerCta';
import JobCard from '@/components/JobCard';
import Reveal from '@/components/Reveal';
import { getIndustries, getPublishedJobs, getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Understand Context',
    desc: 'We start by listening carefully to your business goals, operational reality, or role expectations.',
  },
  {
    num: '02',
    title: 'Structure & Plan',
    desc: 'Clear scope definition, practical recommendations, and transparent alignment before work begins.',
  },
  {
    num: '03',
    title: 'Align & Coordinate',
    desc: 'Thoughtful execution, focused stakeholder communication, and disciplined confidentiality.',
  },
  {
    num: '04',
    title: 'Follow Through',
    desc: 'Consistent review and dependable support focused on long-term organisational clarity.',
  },
] as const;

const VALUES = [
  {
    title: 'Professional Approach',
    desc: 'Structured communication, documented scope, and respectful corporate conduct in every interaction.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Business-Focused Solutions',
    desc: 'Practical recommendations grounded in real organisational priorities rather than generic templates.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
  {
    title: 'People-Oriented Thinking',
    desc: 'Recognising that lasting business performance depends on aligned teams and thoughtful decisions.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Commitment to Quality',
    desc: 'Disciplined attention to detail, discretion, and dependable follow-through across engagements.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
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
      {/* 2. Strong Split-Layout Hero */}
      <section className="split-hero">
        <div className="container">
          <div className="split-hero__grid">
            <div>
              <span className="eyebrow">Management &amp; People Consultancy</span>
              <h1 className="split-hero__title">
                Better Business Begins With Better Decisions.
              </h1>
              <p className="split-hero__lead">
                Management consultancy and people-focused solutions designed to support business
                growth and organisational success.
              </p>
              <div className="split-hero__actions">
                <Link className="btn btn--gold" href="/services">
                  Explore Our Services
                </Link>
                <Link className="btn btn--outline-light" href="/careers">
                  Explore Opportunities
                </Link>
              </div>
              <div className="split-hero__pillars">
                <span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  Jaipur, Rajasthan
                </span>
                <span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  Private Limited Entity
                </span>
                <span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  Confidential Advisory
                </span>
              </div>
            </div>

            <div className="split-hero__visual">
              <div className="split-hero__corner" aria-hidden="true" />
              <div className="split-hero__frame">
                <picture>
                  <source srcSet="/images/hero-consulting-team.webp" type="image/webp" />
                  <img
                    src="/images/hero-consulting-team.jpg"
                    alt="Executives collaborating in a sunlit corporate boardroom with deep forest-green stone and brass accents"
                    width={1152}
                    height={864}
                    fetchPriority="high"
                  />
                </picture>
                <div className="split-hero__tag">RJHITANSH Advisory &amp; Talent Desk</div>
              </div>
            </div>
          </div>
        </div>
        <div className="split-hero__accent-line" aria-hidden="true" />
      </section>

      {/* 3. Prominent Job Search Interface */}
      <section className="job-search-band" aria-label="Job search">
        <div className="container">
          <div className="job-search-bar">
            <div className="job-search-bar__top">
              <span className="job-search-bar__label">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
                Search Career Opportunities
              </span>
              <div className="job-search-bar__quick">
                <Link href="/submit-resume">Submit Resume &rarr;</Link>
                <Link href="/for-employers">Hire Talent &rarr;</Link>
              </div>
            </div>
            <form method="get" action="/careers" className="job-search-bar__form" role="search">
              <div className="search-input-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" />
                </svg>
                <label className="sr-only" htmlFor="hero-job-q">Job title or keyword</label>
                <input
                  id="hero-job-q"
                  name="q"
                  type="search"
                  placeholder="Job title, role, or keyword"
                />
              </div>
              <div className="search-input-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <label className="sr-only" htmlFor="hero-job-loc">Location</label>
                <input
                  id="hero-job-loc"
                  name="location"
                  type="text"
                  placeholder="Location (e.g., Jaipur)"
                />
              </div>
              <button type="submit" className="btn btn--primary">
                Search Jobs
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 4. About RJHITANSH */}
      <section className="section" id="about">
        <div className="container">
          <Reveal className="about-editorial">
            <div className="about-visual">
              <div className="about-visual__frame">
                <picture>
                  <source srcSet="/images/about-collaboration.webp" type="image/webp" />
                  <img
                    src="/images/about-collaboration.jpg"
                    alt="Senior business advisor reviewing strategy notes with a founder in a sunlit office"
                    width={1152}
                    height={864}
                    loading="lazy"
                  />
                </picture>
              </div>
              <div className="about-visual__badge">
                <span>Registered Office: Sanganer, Jaipur</span>
                <span>CIN: {settings.cin}</span>
              </div>
            </div>

            <div>
              <span className="eyebrow">About RJHITANSH</span>
              <h2>Your Partner in Thoughtful Business Growth</h2>
              <p style={{ fontSize: 'var(--text-lead)', color: 'var(--color-text-muted)' }}>
                RJHITANSH Consultancies Private Limited is a Jaipur-based advisory firm built on a
                simple principle: strong organisations are shaped by clear management decisions and
                the right people.
              </p>
              <p style={{ color: 'var(--color-text-muted)' }}>
                We bring structured thinking, honest communication, and a calm, business-first
                approach to every conversation—keeping complexity out and practical clarity in.
              </p>

              <div className="about-mvv-grid">
                <div className="about-mvv">
                  <h3>Mission</h3>
                  <p>Deliver grounded consultancy that brings clarity to business priorities and people decisions.</p>
                </div>
                <div className="about-mvv">
                  <h3>Vision</h3>
                  <p>Be a trusted corporate partner recognised for integrity, discipline, and people focus.</p>
                </div>
                <div className="about-mvv">
                  <h3>Approach</h3>
                  <p>Listen deeply, structure transparently, and execute with accountability.</p>
                </div>
              </div>

              <div style={{ marginTop: 30 }}>
                <Link className="text-link" href="/about-us">
                  Explore our corporate profile <span className="arrow" aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Two Business Verticals (Visually Differentiated) */}
      <section className="section section--light" id="services">
        <div className="container">
          <Reveal className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">Business Verticals</span>
              <h2>Two Complementary Capabilities</h2>
              <p>
                Structured around management consultancy and people-focused advisory, with service
                scopes tailored and confirmed for each engagement.
              </p>
            </div>
            <Link className="text-link" href="/services">
              View All Services <span className="arrow" aria-hidden="true">&rarr;</span>
            </Link>
          </Reveal>

          <div className="grid-2">
            <Reveal>
              <article className="vertical-card vertical-card--forest">
                <div className="vertical-card__media">
                  <picture>
                    <source srcSet="/images/services-consulting.webp" type="image/webp" />
                    <img
                      src="/images/services-consulting.jpg"
                      alt="Modern corporate corridor and executive glass meeting suite"
                      width={1344}
                      height={756}
                      loading="lazy"
                    />
                  </picture>
                </div>
                <div className="vertical-card__body">
                  <div className="vertical-card__top">
                    <span className="vertical-card__icon">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <path d="M3 21h18" />
                        <path d="M5 21V7l7-4 7 4v14" />
                        <path d="M9 11h6M9 15h6" />
                      </svg>
                    </span>
                    <span className="vertical-card__kicker">01 &mdash; Primary Vertical</span>
                  </div>
                  <h3>Management Consultancy</h3>
                  <p style={{ color: 'rgba(255,255,255,0.82)' }}>
                    Business planning, management advisory and organisational improvement designed
                    to bring practical structure to growing enterprises.
                  </p>
                  <ul className="vertical-card__list">
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Business planning &amp; management advisory
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Organisational improvement &amp; clarity
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Structured decision-making support
                    </li>
                  </ul>
                  <div className="vertical-card__action">
                    <Link className="btn btn--gold" href="/services/management-consultancy">
                      Explore Management Consultancy
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal>
              <article className="vertical-card vertical-card--light">
                <div className="vertical-card__media">
                  <picture>
                    <source srcSet="/images/service-hr-interview.webp" type="image/webp" />
                    <img
                      src="/images/service-hr-interview.jpg"
                      alt="Two professionals engaged in a warm corporate interview conversation"
                      width={1200}
                      height={675}
                      loading="lazy"
                    />
                  </picture>
                </div>
                <div className="vertical-card__body">
                  <div className="vertical-card__top">
                    <span className="vertical-card__icon">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <circle cx="9" cy="8" r="3.5" />
                        <path d="M3 20v-1.5a4.5 4.5 0 0 1 4.5-4.5h3a4.5 4.5 0 0 1 4.5 4.5V20" />
                        <path d="M16.5 11.5l2 2 3.5-3.5" />
                      </svg>
                    </span>
                    <span className="vertical-card__kicker">02 &mdash; People Vertical</span>
                  </div>
                  <h3>HR &amp; Recruitment Solutions</h3>
                  <p>
                    Talent discovery and recruitment support connecting thoughtful organisations
                    with capable professionals through a respectful process.
                  </p>
                  <ul className="vertical-card__list">
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Role-aligned talent discovery
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Candidate evaluation &amp; coordination
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Hiring requirement support for employers
                    </li>
                  </ul>
                  <div className="vertical-card__action">
                    <Link className="btn btn--primary" href="/services/hr-recruitment-solutions">
                      Explore HR Solutions
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. How We Work / Our Process */}
      <section className="section" id="process">
        <div className="container">
          <Reveal className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">How We Work</span>
              <h2>A Clear, Disciplined Process</h2>
              <p>
                Whether advising leadership or coordinating a hiring brief, every engagement moves
                through four transparent stages.
              </p>
            </div>
          </Reveal>

          <Reveal className="process-grid">
            {PROCESS_STEPS.map((step) => (
              <div className="process-step" key={step.num}>
                <div className="process-step__num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 7. Latest Job Opportunities (Compact when empty) */}
      <section className="section section--tight" id="latest-jobs">
        <div className="container">
          <Reveal className="section-header" >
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
            <Reveal className="jobs-compact-cta">
              <div>
                <h3>No active vacancies are currently listed.</h3>
                <p>
                  Share your resume securely and our team will keep your profile in view for
                  relevant future opportunities.
                </p>
              </div>
              <div className="jobs-compact-cta__actions">
                <Link className="btn btn--primary" href="/submit-resume">
                  Submit Resume
                </Link>
                <Link className="btn btn--outline" href="/careers">
                  Visit Job Portal
                </Link>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 8. Employer Hiring CTA */}
      <EmployerCta />

      {/* 9. Company Values */}
      <section className="section" id="values">
        <div className="container">
          <Reveal className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">Core Values</span>
              <h2>What Defines Our Work</h2>
            </div>
          </Reveal>
          <Reveal className="grid-4">
            {VALUES.map((item) => (
              <div className="value-item" key={item.title}>
                <div className="value-item__icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 10. Industries — Rendered strictly ONLY when confirmed categories are enabled */}
      {confirmedIndustries.length > 0 && (
        <section className="section section--light" id="industries">
          <div className="container">
            <Reveal className="section-header">
              <div className="section-header__copy">
                <span className="eyebrow">Industries</span>
                <h2>Confirmed Sectors</h2>
              </div>
              <Link className="text-link" href="/industries">
                View All <span className="arrow" aria-hidden="true">&rarr;</span>
              </Link>
            </Reveal>
            <Reveal className="grid-3">
              {confirmedIndustries.map((ind) => (
                <div className="industry-card" key={ind.id}>
                  <h3>{ind.name}</h3>
                  {ind.summary && <p>{ind.summary}</p>}
                </div>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* 11. Contact Section */}
      <ContactSection settings={settings} />
    </>
  );
}
