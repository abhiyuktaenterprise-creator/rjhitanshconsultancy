import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmployerCta from '@/components/EmployerCta';
import ResumeUploadModal, { ResumeModalTrigger } from '@/components/ResumeUploadModal';

export const metadata: Metadata = {
  title: 'Placement Services Pan India',
  description:
    'Dedicated Pan-India placement services connecting qualified candidates with growing organisations through resume review, screening, and interview coordination.',
  alternates: { canonical: '/services/placement-services' },
};

const HIGHLIGHTS = [
  {
    num: '01',
    title: 'Profile & Resume Review',
    desc: 'Every submitted CV is reviewed confidentially against active client mandates — never posted publicly.',
  },
  {
    num: '02',
    title: 'Role & Culture Matching',
    desc: 'We align skills, experience band, compensation expectations, and location preferences before sharing profiles.',
  },
  {
    num: '03',
    title: 'Interview Preparation & Coordination',
    desc: 'Clear briefing on the role, panel scheduling, timely status updates, and structured feedback loops.',
  },
  {
    num: '04',
    title: 'Offer & Joining Support',
    desc: 'Smooth coordination through final selection, notice-period tracking, and onboarding day.',
  },
] as const;

export default function PlacementServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            current="Placement Services"
            trail={[{ label: 'Services', href: '/services' }]}
          />
          <span className="eyebrow">Candidates &amp; Employers</span>
          <h1>Placement Services</h1>
          <p>
            Connecting dependable talent with Pan-India opportunities across white-collar and
            blue-collar roles — backed by respectful screening and transparent coordination.
          </p>
          <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <ResumeModalTrigger className="btn btn--gold">
              Upload Your Resume
            </ResumeModalTrigger>
            <Link className="btn btn--outline-light" href="/careers">
              Browse Open Roles
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split" style={{ marginBottom: 56 }}>
            <div className="prose">
              <span className="eyebrow">People-First Placement</span>
              <h2>Bridging job seekers and growing teams across India</h2>
              <p>
                Finding the right fit requires clarity on both sides. Our placement desk works
                closely with employers on confirmed mandates while supporting candidates with
                honest expectations, clear role briefs, and timely updates.
              </p>
              <p>
                Share your resume once into our private candidate vault (PDF, DOC, or DOCX · max
                5 MB) and our reviewers will reach out whenever a relevant Pan-India opportunity
                aligns with your background.
              </p>
              <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link className="btn btn--primary" href="/submit-resume">
                  Open Full Submission Page
                </Link>
                <Link className="btn btn--outline" href="/for-employers">
                  Hire Through Us
                </Link>
              </div>
            </div>
            <div className="about-media">
              <picture>
                <source srcSet="/images/service-hr-interview.webp" type="image/webp" />
                <img
                  src="/images/service-hr-interview.jpg"
                  alt="Candidate and recruiter discussing career placement opportunities"
                  width={1200}
                  height={675}
                />
              </picture>
            </div>
          </div>

          <span className="eyebrow">How Placement Works</span>
          <h2 style={{ marginBottom: 28 }}>From CV upload to joining day</h2>
          <div className="grid-4">
            {HIGHLIGHTS.map((step) => (
              <div className="process-step" key={step.num}>
                <div className="process-step__num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="grid-2" style={{ gap: 24 }}>
            <article className="mv-card mv-card--dark">
              <span className="mv-card__pill">For Candidates</span>
              <h3>Private CV submission, zero spam</h3>
              <p>
                Your resume is stored outside public web directories and accessed only by
                authorised reviewers evaluating real mandates across white-collar and blue-collar roles.
              </p>
              <div style={{ marginTop: 18 }}>
                <ResumeModalTrigger className="btn btn--gold btn--sm">
                  Upload CV Privately
                </ResumeModalTrigger>
              </div>
            </article>
            <article className="mv-card mv-card--white">
              <span className="mv-card__pill">For Employers</span>
              <h3>Dependable permanent &amp; role-specific placements</h3>
              <p>
                Need pre-screened professionals or operational staff ready to interview? Share your
                brief and receive structured shortlists aligned to your timeline.
              </p>
              <div style={{ marginTop: 18 }}>
                <Link className="btn btn--primary btn--sm" href="/for-employers">
                  Share a Hiring Brief
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <EmployerCta />
      <ResumeUploadModal />
    </>
  );
}
