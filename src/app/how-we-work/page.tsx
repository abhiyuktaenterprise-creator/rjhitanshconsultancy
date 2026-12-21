import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmployerCta from '@/components/EmployerCta';

export const metadata: Metadata = {
  title: 'How We Work',
  description:
    'A clear four-step consulting path from initial conversation and scope agreement through practical options and review.',
  alternates: { canonical: '/how-we-work' },
};

const STEPS = [
  {
    num: '01',
    title: 'Understand the need',
    summary:
      'We listen to the business context, the question to address, and the outcome being considered.',
    details: [
      'Clarify organisational priorities, timeline, and decision makers.',
      'Surface constraints, current practices, and immediate pressure points.',
      'Ensure both sides share the same view of the core question.',
    ],
  },
  {
    num: '02',
    title: 'Agree the scope',
    summary:
      'We define the work, responsibilities, timing, and information needed before proceeding.',
    details: [
      'Document what is included and what belongs in a separate discussion.',
      'Align on confidentiality expectations and points of contact.',
      'Set realistic milestones suited to your team’s capacity.',
    ],
  },
  {
    num: '03',
    title: 'Explore options',
    summary:
      'We review relevant information and present practical options or recommendations within the agreed scope.',
    details: [
      'Evaluate trade-offs clearly rather than defaulting to templates.',
      'Keep recommendations grounded in operational reality.',
      'Communicate progress concisely throughout the review.',
    ],
  },
  {
    num: '04',
    title: 'Review next steps',
    summary:
      'We discuss decisions, owners, and follow-up needs; any further implementation support is separately agreed.',
    details: [
      'Translate agreed choices into clear, sequenced actions.',
      'Confirm internal ownership and practical review checkpoints.',
      'Remain available for follow-up advisory conversations as priorities evolve.',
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
          <h1>A clear path from question to next step</h1>
          <p>
            A simple process helps keep expectations aligned. Exact activities and deliverables are
            confirmed individually for every engagement.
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
            <Link className="btn btn--primary" href="/contact-us">
              Discuss a Business Need
            </Link>
          </div>
        </div>
      </section>

      <EmployerCta />
    </>
  );
}
