import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmployerCta from '@/components/EmployerCta';
import { getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Thoughtful advice for business decisions and people needs — corporate profile, mission, vision, and values of RJHITANSH Consultancies Private Limited.',
  alternates: { canonical: '/about-us' },
};

const CORE_VALUES = [
  ['Clarity', 'Make the issue, options, and next steps understandable.'],
  ['Integrity', 'Communicate scope honestly and avoid promises beyond what can be delivered.'],
  ['Practicality', 'Keep recommendations grounded in the organisation’s context and capacity.'],
  ['Respect for people', 'Consider the people affected by business and workplace decisions.'],
  ['Continuous learning', 'Stay open to new information as needs and operating conditions change.'],
] as const;

export default async function AboutPage() {
  const settings = await getSettings();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="About Us" />
          <span className="eyebrow">About the Company</span>
          <h1>Thoughtful advice for business decisions and people needs</h1>
          <p>
            A consultancy-led approach to business clarity, practical decisions, and people-aware
            thinking.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split">
            <div className="prose">
              <span className="eyebrow">Company Overview</span>
              <h2>{settings.companyName}</h2>
              <p>
                RJHITANSH Consultancies Private Limited is positioned to support organisations
                through management consultancy—starting with a clear understanding of the business
                context, the decisions at hand, and the outcomes the organisation wants to pursue.
                Its primary object under the Memorandum of Association is Management Consultancy
                Activities.
              </p>
              <p>
                A people-focused perspective complements this foundation. Across every conversation,
                our communication remains clear about scope, responsibilities, and practical next
                steps.
              </p>

              <div className="mvv-stack">
                <div className="mvv-item">
                  <h3>Mission</h3>
                  <p>
                    To help organisations think through business priorities with clarity and
                    consider practical, responsible next steps.
                  </p>
                </div>
                <div className="mvv-item">
                  <h3>Vision</h3>
                  <p>
                    To be a trusted consultancy partner for organisations seeking considered
                    management guidance and people-focused solutions.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="about-media" style={{ marginBottom: 24 }}>
                <picture>
                  <source srcSet="/images/about-collaboration.webp" type="image/webp" />
                  <img
                    src="/images/about-collaboration.jpg"
                    alt="Team discussion focused on business planning and people needs"
                    width={1152}
                    height={864}
                  />
                </picture>
              </div>
              <div className="job-spec-box">
                <ul className="job-spec-list">
                  <li><strong>Legal Entity</strong>{settings.companyName}</li>
                  <li><strong>CIN</strong>{settings.cin}</li>
                  <li><strong>Registered Office</strong>{settings.address}</li>
                  <li><strong>Primary MOA Object</strong>Management Consultancy Activities</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <span className="eyebrow">Core Values</span>
          <h2 style={{ marginBottom: 32 }}>Five principles that guide our work</h2>
          <div className="grid-3">
            {CORE_VALUES.map(([title, desc]) => (
              <div className="value-item" key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EmployerCta />
    </>
  );
}
