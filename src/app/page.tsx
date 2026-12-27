import Link from 'next/link';
import ApplicationForm from '@/components/ApplicationForm';
import ContactSection from '@/components/ContactSection';
import EmployerCta from '@/components/EmployerCta';
import FaqAccordion from '@/components/FaqAccordion';
import JobCard from '@/components/JobCard';
import ResumeUploadModal, { ResumeModalTrigger } from '@/components/ResumeUploadModal';
import Reveal from '@/components/Reveal';
import { getLocationSuggestions } from '@/lib/job-filter';
import { getIndustries, getPublishedJobs, getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Understand the requirement',
    desc: 'We capture the role brief, team context, location, compensation band, and hiring timeline across India.',
  },
  {
    num: '02',
    title: 'Agree the scope',
    desc: 'We align on mandate terms, sourcing channels, screening criteria, confidentiality, and ownership before starting.',
  },
  {
    num: '03',
    title: 'Source & shortlist',
    desc: 'We tap Pan-India talent networks, evaluate capability and culture fit, and share vetted shortlists promptly.',
  },
  {
    num: '04',
    title: 'Coordinate & close',
    desc: 'We manage interview scheduling, feedback loops, and onboarding hand-offs—with ongoing payroll support if needed.',
  },
] as const;

const VALUES = [
  {
    title: 'Context-first hiring',
    desc: 'We study your team structure, role expectations, and operating realities before sourcing a single profile.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
  },
  {
    title: 'Clear, agreed scope',
    desc: 'Every recruitment or payroll mandate begins with defined deliverables, realistic timelines, and single-point ownership.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    title: 'Quality over volume',
    desc: 'Structured screening keeps shortlists sharp and relevant—saving hiring managers time without making unrealistic promises.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
  {
    title: 'People-first execution',
    desc: 'Both employers and candidates deserve respectful, transparent updates at every stage from briefing to joining.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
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
  const locationSuggestions = getLocationSuggestions(allJobs);
  const confirmedIndustries = settings.showIndustries
    ? allIndustries.filter((i) => i.status === 'published')
    : [];

  return (
    <>
      {/* 1. Split-Layout Hero */}
      <section className="split-hero">
        <div className="container">
          <div className="split-hero__grid">
            <div>
              <span className="eyebrow hero-anim hero-d1">Job Placement, HR Consultancy &amp; Payroll</span>
              <h1 className="split-hero__title hero-anim hero-d2">
                Connecting the right talent with growing businesses.
              </h1>
              <p className="split-hero__lead hero-anim hero-d3">
                RJHITANSH Consultancies Private Limited delivers focused HR &amp; recruitment
                solutions — manpower recruitment, placement services, white-collar &amp;
                blue-collar hiring across India, and payroll services.
              </p>
              <div className="split-hero__actions hero-anim hero-d4">
                <Link className="btn btn--gold" href="/for-employers">
                  Share a Hiring Brief
                </Link>
                <Link className="btn btn--outline-light" href="/services">
                  Explore HR Services
                </Link>
              </div>
              <div className="split-hero__pillars hero-anim hero-d5">
                <span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  Pan-India Services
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
                  Clear, Confidential Scope
                </span>
              </div>
            </div>

            <div className="hero-bento hero-bento-anim">
              <div className="hero-bento__photo">
                <picture>
                  <source srcSet="/images/hero-consulting-team.webp" type="image/webp" />
                  <img
                    src="/images/hero-consulting-team.jpg"
                    alt="Consultant reviewing business priorities with an organisation's leadership team"
                    width={1152}
                    height={864}
                    fetchPriority="high"
                  />
                </picture>
                <div className="hero-bento__badge">Pan-India Hiring &amp; Payroll Desk</div>
              </div>
              <Link href="/services/manpower-recruitment" className="hero-bento__tile hero-bento__tile--cream">
                <span className="hero-bento__tile-label">01 · Talent &amp; Hiring</span>
                <strong>Job Placement &amp; Hiring</strong>
                <span className="hero-bento__tile-link">Explore more &rarr;</span>
              </Link>
              <Link href="/services/payroll-services" className="hero-bento__tile hero-bento__tile--dark">
                <span className="hero-bento__tile-label">02 · Workforce Ops</span>
                <strong>Payroll Services</strong>
                <span className="hero-bento__tile-link">Explore payroll &rarr;</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="split-hero__accent-line" aria-hidden="true" />
      </section>

      {/* 2. Prominent Job Search Interface */}
      <section className="job-search-band" aria-label="Job search">
        <div className="container">
          <div className="job-search-bar">
            <div className="job-search-bar__top">
              <span className="job-search-bar__label">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
                Find a role that fits your next step
              </span>
              <div className="job-search-bar__quick">
                <ResumeModalTrigger className="job-search-bar__trigger">
                  Submit Your Resume &rarr;
                </ResumeModalTrigger>
                <Link href="/for-employers">Discuss a Hiring Need &rarr;</Link>
              </div>
            </div>
            <form method="get" action="/careers" className="job-search-bar__form" role="search">
              <div className="search-input-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" />
                </svg>
                <label className="sr-only" htmlFor="hero-job-q">Search by job title or skill</label>
                <input
                  id="hero-job-q"
                  name="q"
                  type="search"
                  placeholder="Search by job title, skill, or keyword"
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
                  list="hero-job-loc-list"
                  placeholder="Location (e.g., India)"
                />
                <datalist id="hero-job-loc-list">
                  {locationSuggestions.map((loc) => (
                    <option key={loc} value={loc} />
                  ))}
                </datalist>
              </div>
              <button type="submit" className="btn btn--primary">
                Search Jobs
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 3. About RJHITANSH */}
      <section className="section" id="about">
        <div className="container">
          <Reveal className="about-editorial">
            <div className="about-visual">
              <div className="about-visual__frame">
                <picture>
                  <source srcSet="/images/about-collaboration.webp" type="image/webp" />
                  <img
                    src="/images/about-collaboration.jpg"
                    alt="Team discussion focused on business planning and people needs"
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
              <h2>Dependable hiring and payroll built for growing teams</h2>
              <p style={{ fontSize: 'var(--text-lead)', color: 'var(--color-text-muted)' }}>
                RJHITANSH Consultancies Private Limited partners with organisations across India
                to close critical roles faster and run dependable payroll operations.
              </p>
              <p style={{ color: 'var(--color-text-muted)' }}>
                From executive and white-collar searches to high-volume blue-collar staffing and
                monthly salary administration, our communication stays transparent, structured, and
                grounded in each client’s operating reality.
              </p>

              <div style={{ marginTop: 28 }}>
                <Link className="btn btn--outline" href="/about-us">
                  Read our corporate profile <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Standalone Section: Mission, Vision & Core Values */}
      <section className="section section--light" id="mission-values">
        <div className="container">
          <Reveal className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">Purpose &amp; Principles</span>
              <h2>Mission, Vision &amp; Core Values</h2>
              <p>Built on discipline and candour—guiding how we think, scope engagements, and work with people.</p>
            </div>
          </Reveal>

          <Reveal className="mv-bento">
            <div className="mv-bento__top">
              <article className="mv-card mv-card--dark">
                <span className="mv-card__pill">Mission</span>
                <h3>Right talent, dependable workforce operations</h3>
                <p>
                  To connect growing organisations across India with vetted talent through honest
                  screening, responsive coordination, and structured payroll administration.
                </p>
              </article>
              <article className="mv-card mv-card--white">
                <span className="mv-card__pill">Vision</span>
                <h3>A trusted Pan-India HR partner</h3>
                <p>
                  To be the go-to recruitment, placement, and payroll partner for employers and job
                  seekers who value clarity, speed, and respect for people.
                </p>
              </article>
            </div>

            <div className="mv-values-wrap">
              <div className="mv-values-head">
                <span className="mv-card__pill">Core Values</span>
                <h3>Built on discipline and candour</h3>
              </div>
              <div className="grid-4">
                <div className="mv-value-tile">
                  <span className="mv-value-tile__num">01</span>
                  <h4>Clarity</h4>
                  <p>Keep role briefs, terms, and hiring updates clear at every step.</p>
                </div>
                <div className="mv-value-tile">
                  <span className="mv-value-tile__num">02</span>
                  <h4>Integrity</h4>
                  <p>Communicate honestly on timelines, fit, and deliverable scope.</p>
                </div>
                <div className="mv-value-tile">
                  <span className="mv-value-tile__num">03</span>
                  <h4>Practicality</h4>
                  <p>Focus on screened, job-ready talent aligned to budget and urgency.</p>
                </div>
                <div className="mv-value-tile">
                  <span className="mv-value-tile__num">04</span>
                  <h4>Respect for people</h4>
                  <p>Treat every employer mandate and candidate profile with dignity.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Two Business Verticals */}
      <section className="section" id="services">
        <div className="container">
          <Reveal className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">Our Services</span>
              <h2>Focused HR, recruitment &amp; payroll solutions</h2>
              <p>
                Structured placement, talent acquisition, and payroll services designed around
                your workforce requirements across white-collar, blue-collar, and permanent roles Pan India.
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
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                    </span>
                    <span className="vertical-card__kicker">01 &mdash; Recruitment &amp; Talent</span>
                  </div>
                  <h3>Job Placement &amp; Talent Solutions</h3>
                  <p style={{ color: 'rgba(255,255,255,0.82)' }}>
                    Dedicated HR consultancy and end-to-end hiring support matching dependable
                    candidates with the right roles.
                  </p>
                  <ul className="vertical-card__list">
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Manpower Recruitment
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Placement Services
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Talent Solutions &amp; Screening
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Permanent &amp; Volume Hiring
                    </li>
                  </ul>
                  <div className="vertical-card__action">
                    <Link className="btn btn--gold" href="/services/manpower-recruitment">
                      Explore more
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={110}>
              <article className="vertical-card vertical-card--light">
                <div className="vertical-card__media">
                  <picture>
                    <source srcSet="/images/service-hr-interview.webp" type="image/webp" />
                    <img
                      src="/images/service-hr-interview.jpg"
                      alt="Professional meeting between a hiring leader and a candidate"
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
                    <span className="vertical-card__kicker">02 &mdash; Payroll Services</span>
                  </div>
                  <h3>Payroll Services &amp; HR Ops</h3>
                  <p>
                    Structured payroll processing and employee pay-cycle coordination that keeps
                    workforce operations accurate and stress-free.
                  </p>
                  <ul className="vertical-card__list">
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Monthly payroll processing
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Attendance &amp; salary-cycle coordination
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Payslip &amp; record administration
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      Dedicated HR support desk
                    </li>
                  </ul>
                  <div className="vertical-card__action">
                    <Link className="btn btn--primary" href="/services/payroll-services">
                      Explore Payroll Services
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. How We Work */}
      <section className="section section--light" id="process">
        <div className="container">
          <Reveal className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">How We Work</span>
              <h2>A structured path from brief to onboarding</h2>
              <p>
                A disciplined four-step process keeps hiring and payroll mandates predictable,
                transparent, and aligned to your timelines.
              </p>
            </div>
            <Link className="text-link" href="/how-we-work">
              Explore Our Process <span className="arrow" aria-hidden="true">&rarr;</span>
            </Link>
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

      {/* 6. Latest Job Opportunities */}
      <section className="section section--tight" id="latest-jobs">
        <div className="container">
          <Reveal className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">Careers</span>
              <h2>Find a role that fits your next step</h2>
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
                <h3>There are no current openings listed.</h3>
                <p>
                  Please check back soon for future opportunities, or submit your resume for
                  confidential consideration.
                </p>
              </div>
              <div className="jobs-compact-cta__actions">
                <ResumeModalTrigger className="btn btn--primary">
                  Upload Your CV Privately
                </ResumeModalTrigger>
                <Link className="btn btn--outline" href="/careers">
                  See Open Roles
                </Link>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 6b. Submit Resume Section (Candidates) */}
      <section className="section section--light" id="submit-resume">
        <div className="container">
          <Reveal className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">For Candidates</span>
              <h2>Submit your resume privately</h2>
              <p>
                Looking for your next role across India? Share your CV once into our secure,
                non-public vault so our hiring team can match you with upcoming white-collar and
                blue-collar opportunities.
              </p>
            </div>
            <Link className="text-link" href="/submit-resume">
              Open full submission page <span className="arrow" aria-hidden="true">&rarr;</span>
            </Link>
          </Reveal>

          <Reveal className="contact-layout">
            <div className="contact-panel">
              <div>
                <h3>One CV, Pan-India Reach</h3>
                <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.96rem' }}>
                  No public job-board listings, no spam. Authorised reviewers evaluate your profile
                  against confirmed employer mandates.
                </p>
              </div>

              <div className="contact-panel__highlights">
                <div>
                  <span className="contact-panel__dot" aria-hidden="true" />
                  <span>01 · Private Vault — stored outside public web directories</span>
                </div>
                <div>
                  <span className="contact-panel__dot" aria-hidden="true" />
                  <span>02 · White-Collar &amp; Blue-Collar roles across India</span>
                </div>
                <div>
                  <span className="contact-panel__dot" aria-hidden="true" />
                  <span>03 · Direct coordination for interviews &amp; shortlisting</span>
                </div>
              </div>

              <div className="contact-panel__items">
                <div className="contact-panel__item">
                  <strong>Accepted Formats</strong>
                  <p>PDF, DOC, or DOCX · Maximum 5 MB</p>
                </div>
                <div className="contact-panel__item">
                  <strong>Verification</strong>
                  <p>Every upload is checked for file integrity before secure storage.</p>
                </div>
                <div className="contact-panel__item">
                  <strong>Want to browse openings first?</strong>
                  <Link href="/careers">Explore open roles &rarr;</Link>
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              <h3 style={{ marginBottom: 6 }}>Upload your CV</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.94rem', marginBottom: 22 }}>
                Share your details below — it takes less than a minute.
              </p>
              <ApplicationForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Employer CTA */}
      <EmployerCta />

      {/* 8. Why Choose Us */}
      <section className="section" id="why-us">
        <div className="container">
          <Reveal className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">Why Choose Us</span>
              <h2>A disciplined approach from the first brief</h2>
              <p>
                How a recruitment partner screens, communicates, and delivers matters as much as
                the role being filled.
              </p>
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

      {/* 9. Industries — only rendered when confirmed */}
      {confirmedIndustries.length > 0 && (
        <section className="section section--light" id="industries">
          <div className="container">
            <Reveal className="section-header">
              <div className="section-header__copy">
                <span className="eyebrow">Industries We Serve</span>
                <h2>Hiring across key sectors</h2>
              </div>
              <Link className="text-link" href="/industries">
                View All <span className="arrow" aria-hidden="true">&rarr;</span>
              </Link>
            </Reveal>
            <Reveal className="grid-4">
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

      {/* Common Questions FAQ */}
      <section className="section" id="faq">
        <div className="container">
          <div className="about-split">
            <Reveal>
              <span className="eyebrow">Common Questions</span>
              <h2>Answers before you reach out</h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-lead)' }}>
                Straightforward clarity on how we start conversations, define scope, and handle
                submitted information.
              </p>
              <div style={{ marginTop: 24 }}>
                <Link className="text-link" href="/how-we-work">
                  Read how we work <span className="arrow" aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </Reveal>
            <Reveal>
              <FaqAccordion />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. Contact Section */}
      <ContactSection settings={settings} />

      {/* Resume Upload Popup Modal (triggered from Find a Role sections) */}
      <ResumeUploadModal />
    </>
  );
}
