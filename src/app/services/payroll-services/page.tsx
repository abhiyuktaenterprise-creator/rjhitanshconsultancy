import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmployerCta from '@/components/EmployerCta';

export const metadata: Metadata = {
  title: 'Payroll Services Pan India',
  description:
    'Accurate monthly payroll processing, attendance reconciliation, payslip generation, and statutory compliance coordination (PF, ESI, PT, TDS) across India.',
  alternates: { canonical: '/services/payroll-services' },
};

const PILLARS = [
  {
    title: 'Monthly Salary Processing',
    desc: 'Accurate end-to-end salary computation incorporating earnings, incentives, arrears, reimbursements, and authorised deductions.',
  },
  {
    title: 'Attendance & Leave Coordination',
    desc: 'Structured reconciliation of shift rosters, overtime, paid/unpaid leave inputs, and joining/exit prorations.',
  },
  {
    title: 'Payslips & Payroll Records',
    desc: 'Timely employee payslip generation, bank disbursement sheets, and clean monthly audit-ready payroll registers.',
  },
  {
    title: 'Statutory Compliance Coordination',
    desc: 'Disciplined coordination for PF, ESI, Professional Tax (PT), and TDS documentation aligned to Indian payroll timelines.',
  },
] as const;

const CYCLE = [
  {
    num: '01',
    title: 'Collect Inputs',
    desc: 'Confirm attendance, leave, new joiners, exits, incentives, and deductions before cut-off.',
  },
  {
    num: '02',
    title: 'Process & Reconcile',
    desc: 'Run monthly payroll calculations and share draft registers for accuracy verification.',
  },
  {
    num: '03',
    title: 'Approve & Disburse',
    desc: 'Finalise approved bank sheets and issue accurate payslips on the scheduled pay date.',
  },
  {
    num: '04',
    title: 'Report & Support',
    desc: 'Deliver compliance summaries, maintain records, and resolve employee pay queries promptly.',
  },
] as const;

export default function PayrollServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            current="Payroll Services"
            trail={[{ label: 'Services', href: '/services' }]}
          />
          <span className="eyebrow">Workforce Operations</span>
          <h1>Payroll Services</h1>
          <p>
            Dependable monthly payroll administration, attendance-linked pay coordination, and
            statutory compliance support for organisations operating across India.
          </p>
          <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link className="btn btn--gold" href="/for-employers">
              Request Payroll Support
            </Link>
            <Link className="btn btn--outline-light" href="/contact-us">
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split" style={{ marginBottom: 56 }}>
            <div className="prose">
              <span className="eyebrow">Accurate &amp; On-Schedule</span>
              <h2>Keep every salary cycle accurate and stress-free</h2>
              <p>
                Running payroll cleanly protects employee trust and saves leadership hours every
                month. Our payroll services support growing businesses across white-collar and
                blue-collar teams with disciplined cut-offs, clear variance checks, and reliable
                documentation.
              </p>
              <p>
                Exact service scope, headcount slabs, and statutory responsibilities are confirmed
                in writing for each engagement before onboarding your first payroll cycle.
              </p>
            </div>
            <div className="about-media">
              <picture>
                <source srcSet="/images/hero-office.webp" type="image/webp" />
                <img
                  src="/images/hero-office.jpg"
                  alt="Modern corporate office environment supporting payroll administration"
                  width={1344}
                  height={756}
                />
              </picture>
            </div>
          </div>

          <span className="eyebrow">What’s Included</span>
          <h2 style={{ marginBottom: 28 }}>Core payroll capabilities</h2>
          <div className="grid-2" style={{ gap: 24 }}>
            {PILLARS.map((item) => (
              <div className="card" key={item.title} style={{ borderTop: '3px solid var(--color-gold-action)' }}>
                <h3>{item.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <span className="eyebrow">Monthly Workflow</span>
          <h2 style={{ marginBottom: 28 }}>A predictable four-step pay cycle</h2>
          <div className="process-grid">
            {CYCLE.map((step) => (
              <div className="process-step" key={step.num}>
                <div className="process-step__num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EmployerCta />
    </>
  );
}
