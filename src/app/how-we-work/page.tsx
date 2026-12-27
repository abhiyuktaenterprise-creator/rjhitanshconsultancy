import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmployerCta from '@/components/EmployerCta';

export const metadata: Metadata = {
  title: 'How We Work',
  description:
    'A structured four-step recruitment and payroll process — from role briefing and scope alignment through Pan-India sourcing, screening, and onboarding.',
  alternates: { canonical: '/how-we-work' },
};

const STEPS = [
  {
    num: '01',
    title: 'Understand the requirement',
    summary:
      'We capture the role brief, team structure, location, compensation band, and hiring urgency across India.',
    details: [
      'Clarify must-have capabilities, experience level, and reporting lines.',
      'Align on white-collar, blue-collar, permanent, or volume staffing needs.',
      'Confirm target joining timelines and key interviewers.',
    ],
  },
  {
    num: '02',
    title: 'Agree the scope',
    summary:
      'We define deliverables, sourcing channels, confidentiality terms, and points of contact before launching.',
    details: [
      'Document responsibilities across screening, scheduling, and feedback loops.',
      'Align on commercial terms and payroll scope where applicable.',
      'Set realistic shortlist milestones suited to your hiring capacity.',
    ],
  },
  {
    num: '03',
    title: 'Source & shortlist',
    summary:
      'We tap active and passive Pan-India talent networks, evaluate role fit, and deliver vetted shortlists.',
    details: [
      'Screen profiles rigorously on skill relevance, stability, and readiness.',
      'Avoid padded shortlists—every profile maps directly to the brief.',
      'Share concise status updates throughout active sourcing.',
    ],
  },
  {
    num: '04',
    title: 'Coordinate & close',
    summary:
      'We manage interview scheduling, timely feedback, and onboarding coordination—with optional payroll support.',
    details: [
      'Keep candidates and hiring teams aligned through every interview round.',
      'Support offer communication and smooth joining follow-through.',
      'Transition teams seamlessly into monthly payroll administration if requested.',
    ],
  },
] as const;

export default function HowWeWorkPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="How We Work" />
          <span className="eyebrow">Our Process</span>
          <h1>A structured path from brief to onboarding</h1>
          <p>
            Clear checkpoints keep hiring managers and candidates aligned across every Pan-India
            recruitment and payroll mandate.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: 28 }}>
            {STEPS.map((step) => (
              <article className="card" key={step.num} style={{ borderTop: '3px solid var(--color-gold)' }}>
                <div className="process-step__num" style={{ marginBottom: 12 }}>
                  {step.num}
                </div>
                <h2 style={{ fontSize: '1.45rem', marginBottom: 10 }}>{step.title}</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: 18 }}>{step.summary}</p>
                <ul style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '0.94rem' }}>
                  {step.details.map((d) => (
                    <li key={d} style={{ marginBottom: 6 }}>{d}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 48, textAlign: 'center' }}>
            <Link className="btn btn--primary" href="/for-employers">
              Share a Hiring Brief
            </Link>
          </div>
        </div>
      </section>

      <EmployerCta />
    </>
  );
}
