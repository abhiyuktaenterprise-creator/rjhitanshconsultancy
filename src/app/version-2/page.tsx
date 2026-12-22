import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import FaqAccordion from '@/components/FaqAccordion';
import JobCard from '@/components/JobCard';
import V2Motion from '@/components/V2Motion';
import { getIndustries, getPublishedJobs, getSettings } from '@/lib/store';
import './v2.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Option 2 — Job Placement, HR Consultancy & Payroll',
  description:
    'RJHITANSH Consultancies Private Limited — Job Placement, HR Consultancy, Talent Solutions, Blue-Collar, White-Collar & Permanent Hiring, and Payroll Management in Jaipur, Rajasthan.',
  alternates: { canonical: '/version-2' },
  robots: { index: false, follow: false },
};

const TRUST_PILLARS = [
  {
    title: 'Jaipur Headquartered',
    desc: 'Registered Private Limited company based in Sanganer, Jaipur, serving organisations with local understanding.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: 'Clear Engagement Scope',
    desc: 'Every advisory brief or hiring discussion starts with documented priorities and transparent expectations.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    title: 'People-First Evaluation',
    desc: 'Respectful, role-aligned communication supporting both hiring teams and job seekers fairly.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Confidential Handling',
    desc: 'Business briefs and uploaded candidate resumes are stored privately and never exposed publicly.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
] as const;

const PROCESS = [
  ['01', 'Share Your Requirement', 'Outline your business priority, operating question, or open role through our enquiry form.'],
  ['02', 'Define Clear Scope', 'Align on expectations, timelines, confidentiality, and deliverables before moving ahead.'],
  ['03', 'Review & Coordinate', 'Structured evaluation of business options or relevant candidate profiles with concise updates.'],
  ['04', 'Move Forward', 'Clear next steps and follow-through focused on practical, sustainable outcomes.'],
] as const;

export default async function VersionTwoPage() {
  const [settings, jobs, allIndustries] = await Promise.all([
    getSettings(),
    getPublishedJobs(),
    getIndustries(),
  ]);
  const latestJobs = jobs.slice(0, 4);
  const industries = allIndustries.filter((i) => i.status === 'published');

  return (
    <div className="v2-page">
      <V2Motion />
      {/* 1. Energetic Jobingo-Inspired Navy & Amber Hero with Built-In Search */}
      <section className="v2-hero">
        <div className="v2-container">
          <div className="v2-hero__grid">
            <div>
              <span className="v2-badge v2-anim-in v2-d1">Job Placement · HR Consultancy · Payroll · Jaipur</span>
              <h1 className="v2-hero__title v2-anim-in v2-d2">
                Connecting Businesses With the <em>Right Talent</em> Faster.
              </h1>
              <p className="v2-hero__lead v2-anim-in v2-d3">
                Dedicated HR &amp; recruitment solutions — job placement, talent sourcing,
                blue-collar, white-collar &amp; permanent hiring, and payroll management.
              </p>

              <form method="get" action="/careers" className="v2-search-box v2-anim-in v2-d4" role="search">
                <div className="v2-search-field">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M21 21l-4.3-4.3" />
                  </svg>
                  <label className="sr-only" htmlFor="v2-q">Job title or skill</label>
                  <input id="v2-q" name="q" type="search" placeholder="Job title, role, or skill" />
                </div>
                <div className="v2-search-field">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <label className="sr-only" htmlFor="v2-loc">Location</label>
                  <input id="v2-loc" name="location" type="text" placeholder="City or location" />
                </div>
                <button type="submit" className="v2-btn v2-btn--amber">Search Jobs</button>
              </form>

              <div className="v2-hero__quick v2-anim-in v2-d5">
                <span>Quick actions:</span>
                <Link href="/for-employers">Hire Talent <span className="v2-arrow" aria-hidden="true">&rarr;</span></Link>
                <Link href="/submit-resume">Submit Your Resume <span className="v2-arrow" aria-hidden="true">&rarr;</span></Link>
                <Link href="/services">Explore Services <span className="v2-arrow" aria-hidden="true">&rarr;</span></Link>
              </div>
            </div>

            <div className="v2-hero__visual v2-anim-frame">
              <div className="v2-hero__frame">
                <picture>
                  <source srcSet="/images/v2-hero-advisory.webp" type="image/webp" />
                  <img
                    src="/images/v2-hero-advisory.jpg"
                    alt="Managing consultant presenting a strategic roadmap to executives in a bright corporate boardroom"
                    width={1152}
                    height={864}
                    fetchPriority="high"
                  />
                </picture>
              </div>
              <div className="v2-hero__float">
                <span>Corporate Identity</span>
                <strong>CIN: {settings.cin}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dual-Audience Action Cards (Employer vs Candidate) */}
      <section className="v2-dual-band" aria-label="Choose your journey">
        <div className="v2-container">
          <div className="v2-dual-grid">
            <div className="v2-dual-card v2-dual-card--employer" data-v2-reveal>
              <span className="v2-dual-card__tag">For Employers &amp; Businesses</span>
              <h3>Looking for Business Guidance or Talent?</h3>
              <p>
                Share your management priority or hiring brief. Our team reviews every enquiry
                personally and confirms clear scope before starting.
              </p>
              <div style={{ marginTop: 'auto' }}>
                <Link className="v2-btn v2-btn--navy" href="/for-employers">
                  Share a Hiring Brief <span className="v2-arrow" aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            <div className="v2-dual-card v2-dual-card--candidate" data-v2-reveal style={{ '--v2-delay': '90ms' } as React.CSSProperties}>
              <span className="v2-dual-card__tag">For Job Seekers &amp; Professionals</span>
              <h3>Ready to Explore Your Next Opportunity?</h3>
              <p>
                Browse verified openings or upload your latest CV privately (PDF, DOC, DOCX) so
                our team can keep your profile in view for future relevance.
              </p>
              <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <Link className="v2-btn v2-btn--amber" href="/submit-resume">
                  Upload Your CV Privately
                </Link>
                <Link className="v2-btn v2-btn--outline-navy" href="/careers">
                  See Open Roles
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About */}
      <section className="v2-section" id="v2-about">
        <div className="v2-container">
          <div className="v2-about-grid">
            <div className="v2-about-img" data-v2-reveal>
              <picture>
                <source srcSet="/images/v2-about-strategy.webp" type="image/webp" />
                <img
                  src="/images/v2-about-strategy.jpg"
                  alt="Two senior corporate advisors discussing strategy while walking through a sunlit office atrium"
                  width={1152}
                  height={864}
                  loading="lazy"
                />
              </picture>
            </div>
            <div data-v2-reveal style={{ '--v2-delay': '100ms' } as React.CSSProperties}>
              <span className="v2-badge">About RJHITANSH</span>
              <h2 className="v2-h2">Your Practical Partner for Business &amp; People</h2>
              <p className="v2-sub" style={{ marginBottom: '1rem' }}>
                {settings.companyName} is a Jaipur-based HR &amp; recruitment consultancy focused
                on job placement, talent solutions, blue-collar, white-collar &amp; permanent
                hiring, and payroll management.
              </p>
              <p style={{ color: 'var(--v2-muted)', marginBottom: '1.1rem' }}>
                We focus on clear communication, honest scope, and practical recommendations—avoiding
                inflated promises so both organisations and candidates know exactly what to expect.
              </p>
              <p style={{ color: 'var(--v2-muted)', fontSize: '0.94rem', marginBottom: '1.75rem' }}>
                Headquartered in Sanganer, Jaipur, Rajasthan — supporting organisations locally and
                coordinating remote discussions based on each enquiry’s practical needs.
              </p>
              <Link className="v2-btn v2-btn--outline-navy" href="/about-us">
                Read Corporate Profile <span className="v2-arrow" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Solutions Grid */}
      <section className="v2-section v2-section--surface" id="v2-services">
        <div className="v2-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="v2-badge">Our Solutions</span>
              <h2 className="v2-h2">HR, Recruitment &amp; Payroll Solutions</h2>
              <p className="v2-sub">
                Focused hiring across blue-collar, white-collar, and permanent roles alongside
                dependable payroll management.
              </p>
            </div>
            <Link className="v2-btn v2-btn--outline-navy" href="/services">
              All Services <span className="v2-arrow" aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="v2-sol-grid">
            <article className="v2-sol-card" data-v2-reveal>
              <div className="v2-sol-card__media">
                <picture>
                  <source srcSet="/images/v2-service-recruitment.webp" type="image/webp" />
                  <img src="/images/v2-service-recruitment.jpg" alt="Welcoming HR recruitment interview in a bright glass meeting pod" width={1280} height={720} loading="lazy" />
                </picture>
              </div>
              <div className="v2-sol-card__body">
                <span className="v2-badge" style={{ alignSelf: 'flex-start' }}>Recruitment &amp; Talent</span>
                <h3>Job Placement &amp; Hiring Solutions</h3>
                <p>Structured recruitment connecting dependable candidates with growing employers.</p>
                <ul className="v2-check-list">
                  <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Job Placement &amp; HR Consultancy</li>
                  <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Blue-Collar Hiring</li>
                  <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>White-Collar Hiring</li>
                  <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Permanent Hiring</li>
                </ul>
                <Link className="v2-btn v2-btn--navy" style={{ marginTop: 'auto', alignSelf: 'flex-start' }} href="/services/hr-recruitment-solutions">
                  Explore Hiring Solutions <span className="v2-arrow" aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>

            <article className="v2-sol-card" data-v2-reveal style={{ '--v2-delay': '110ms' } as React.CSSProperties}>
              <div className="v2-sol-card__media">
                <picture>
                  <source srcSet="/images/v2-service-management.webp" type="image/webp" />
                  <img src="/images/v2-service-management.jpg" alt="Modern corporate boardroom prepared for HR and payroll administration" width={1280} height={720} loading="lazy" />
                </picture>
              </div>
              <div className="v2-sol-card__body">
                <span className="v2-badge" style={{ alignSelf: 'flex-start' }}>Workforce Ops</span>
                <h3>Payroll Management &amp; Talent Support</h3>
                <p>Accurate salary-cycle administration and ongoing talent coordination for teams.</p>
                <ul className="v2-check-list">
                  <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Talent Solutions &amp; Screening</li>
                  <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Monthly Payroll Processing</li>
                  <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Attendance &amp; Pay-Cycle Coordination</li>
                  <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Payslip &amp; Record Administration</li>
                </ul>
                <Link className="v2-btn v2-btn--amber" style={{ marginTop: 'auto', alignSelf: 'flex-start' }} href="/services#payroll">
                  Explore Payroll Management <span className="v2-arrow" aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Industries We Serve */}
      <section className="v2-section" id="v2-industries">
        <div className="v2-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="v2-badge">Industries We Serve</span>
              <h2 className="v2-h2">Sectors We Hire Across</h2>
              <p className="v2-sub">
                Blue-collar, white-collar, and permanent recruitment across core business industries.
              </p>
            </div>
            <Link className="v2-btn v2-btn--outline-navy" href="/industries">
              All Industries <span className="v2-arrow" aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="v2-industry-grid">
            {industries.map((ind, idx) => (
              <div
                className="v2-industry-card"
                key={ind.id}
                data-v2-reveal
                style={{ '--v2-delay': `${idx * 55}ms` } as React.CSSProperties}
              >
                <h3>{ind.name}</h3>
                {ind.summary && <p>{ind.summary}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Work With Us */}
      <section className="v2-section v2-section--surface">
        <div className="v2-container">
          <span className="v2-badge">Why Choose Us</span>
          <h2 className="v2-h2">Built Around Trust, Clarity &amp; People</h2>
          <div className="v2-trust-grid">
            {TRUST_PILLARS.map((item, idx) => (
              <div
                className="v2-trust-card"
                key={item.title}
                data-v2-reveal
                style={{ '--v2-delay': `${idx * 70}ms` } as React.CSSProperties}
              >
                <span className="v2-trust-card__icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 4-Step Process */}
      <section className="v2-section">
        <div className="v2-container">
          <span className="v2-badge">How It Works</span>
          <h2 className="v2-h2">Simple Four-Step Process</h2>
          <p className="v2-sub">Transparent collaboration from your very first enquiry.</p>
          <div className="v2-steps-grid">
            {PROCESS.map(([num, title, desc], idx) => (
              <div
                className="v2-step-card"
                key={num}
                data-v2-reveal
                style={{ '--v2-delay': `${idx * 75}ms` } as React.CSSProperties}
              >
                <span className="v2-step-card__num">{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Latest Opportunities */}
      <section className="v2-section">
        <div className="v2-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="v2-badge">Careers</span>
              <h2 className="v2-h2" style={{ marginBottom: 0 }}>Latest Job Opportunities</h2>
            </div>
            <Link className="v2-btn v2-btn--outline-navy" href="/careers">
              View All Jobs <span className="v2-arrow" aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {latestJobs.length > 0 ? (
            <div className="grid-2" style={{ marginTop: '2rem' }} data-v2-reveal>
              {latestJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="v2-jobs-strip" data-v2-reveal>
              <div>
                <h3>No active vacancies are currently listed.</h3>
                <p>Share your resume securely and our team will keep your profile in view for future openings.</p>
              </div>
              <Link className="v2-btn v2-btn--amber" href="/submit-resume">Submit Your Resume</Link>
            </div>
          )}
        </div>
      </section>

      {/* 7.5. Employer & Candidate Readiness Highlights */}
      <section className="v2-section v2-section--surface" id="v2-readiness">
        <div className="v2-container">
          <span className="v2-badge">Prepare With Clarity</span>
          <h2 className="v2-h2">Two Clear Paths to Get Started</h2>
          <p className="v2-sub">
            Whether you are scoping a business or hiring brief, or sharing your profile for upcoming
            roles, knowing what to include saves time on both sides.
          </p>

          <div className="v2-ready-grid">
            <div className="v2-ready-card" data-v2-reveal>
              <span className="v2-dual-card__tag" style={{ color: 'var(--v2-navy)' }}>For Employers &amp; Leaders</span>
              <h3>What to include in your brief</h3>
              <ul className="v2-check-list">
                <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Business priority or role responsibilities</li>
                <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Location, work mode, and estimated vacancies</li>
                <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Core capability or experience requirements</li>
                <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Preferred timeline for starting discussions</li>
              </ul>
              <Link className="v2-btn v2-btn--navy" style={{ marginTop: 'auto', alignSelf: 'flex-start' }} href="/for-employers">
                Share a Hiring Brief <span className="v2-arrow" aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            <div className="v2-ready-card v2-ready-card--amber" data-v2-reveal style={{ '--v2-delay': '100ms' } as React.CSSProperties}>
              <span className="v2-dual-card__tag">For Candidates</span>
              <h3>How we support job seekers</h3>
              <ul className="v2-check-list">
                <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Secure CV upload (PDF, DOC, DOCX up to 5 MB)</li>
                <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Stored privately — never posted publicly online</li>
                <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Reviewed against real, active hiring briefs</li>
                <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>Honest, direct follow-up when a fit arises</li>
              </ul>
              <Link className="v2-btn v2-btn--amber" style={{ marginTop: 'auto', alignSelf: 'flex-start' }} href="/submit-resume">
                Upload Your CV Privately <span className="v2-arrow" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7.8. Common Questions FAQ */}
      <section className="v2-section" id="v2-faq">
        <div className="v2-container">
          <div className="v2-faq-grid">
            <div data-v2-reveal>
              <span className="v2-badge">Common Questions</span>
              <h2 className="v2-h2">Answers Before You Reach Out</h2>
              <p className="v2-sub" style={{ marginBottom: '1.5rem' }}>
                Clear answers on engagement scoping, our Jaipur office, and how candidate resumes
                are handled privately.
              </p>
              <Link className="v2-btn v2-btn--outline-navy" href="/how-we-work">
                Read How We Work <span className="v2-arrow" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
            <div className="v2-faq-wrap" data-v2-reveal style={{ '--v2-delay': '90ms' } as React.CSSProperties}>
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Contact Section */}
      <section className="v2-section v2-section--surface" id="v2-contact">
        <div className="v2-container">
          <span className="v2-badge">Contact Us</span>
          <h2 className="v2-h2">Start a Conversation</h2>
          <p className="v2-sub">Reach out for business consultancy, employer hiring enquiries, or candidate questions.</p>

          <div className="v2-contact-grid">
            <div className="v2-contact-navy" data-v2-reveal>
              <div>
                <h3>Corporate Office</h3>
                <p style={{ color: 'rgba(255,255,255,0.78)' }}>Send an enquiry and our team will respond directly.</p>
              </div>
              <div className="v2-contact-highlights">
                <div>
                  <span className="v2-contact-dot" aria-hidden="true" />
                  <span>Job placement, talent solutions &amp; HR consultancy</span>
                </div>
                <div>
                  <span className="v2-contact-dot" aria-hidden="true" />
                  <span>Blue-collar, white-collar &amp; permanent hiring</span>
                </div>
                <div>
                  <span className="v2-contact-dot" aria-hidden="true" />
                  <span>Payroll management &amp; candidate CV submissions</span>
                </div>
              </div>
              <div style={{ display: 'grid', gap: 18 }}>
                <div><strong>Company</strong><p>{settings.companyName}</p></div>
                <div><strong>Registered Office</strong><p>{settings.address}</p></div>
                <div><strong>CIN</strong><p>{settings.cin}</p></div>
                {settings.contactEmail && (
                  <div><strong>Email</strong><a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a></div>
                )}
                {settings.contactPhone && (
                  <div><strong>Phone</strong><a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}>{settings.contactPhone}</a></div>
                )}
              </div>
            </div>
            <div className="v2-contact-form-wrap" data-v2-reveal style={{ '--v2-delay': '100ms' } as React.CSSProperties}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
