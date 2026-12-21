import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmployerCta from '@/components/EmployerCta';
import { getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Corporate overview, mission, vision, core values, and registered details of RJHITANSH Consultancies Private Limited.',
  alternates: { canonical: '/about-us' },
};

export default async function AboutPage() {
  const settings = await getSettings();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="About Us" />
          <span className="eyebrow">Corporate Profile</span>
          <h1>Your Partner in Business Growth</h1>
          <p>
            Practical corporate consultancy anchored in clear thinking, professionalism, and
            respect for people.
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
                Incorporated in Rajasthan, RJHITANSH Consultancies Private Limited is structured
                around Management Consultancy Activities as its primary object under its Memorandum
                of Association.
              </p>
              <p>
                We focus on providing grounded guidance, organisational insight, and
                people-oriented perspectives tailored to real business needs—without inflated
                claims or unnecessary complexity.
              </p>

              <div className="mvv-stack">
                <div className="mvv-item">
                  <h3>Mission</h3>
                  <p>
                    To support organisations with practical, transparent consultancy that enhances
                    clarity in decision-making and day-to-day execution.
                  </p>
                </div>
                <div className="mvv-item">
                  <h3>Vision</h3>
                  <p>
                    To build enduring corporate relationships founded on integrity, accountability,
                    and thoughtful people-focused thinking.
                  </p>
                </div>
                <div className="mvv-item">
                  <h3>Core Values</h3>
                  <p>
                    Integrity · Clarity · Accountability · Respect for People · Commitment to
                    Quality.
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
                    alt="Senior business advisor reviewing strategy notes with a founder"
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
                  <li>
                    <strong>Leadership</strong>
                    {settings.showLeadership
                      ? 'Verified leadership information approved for display.'
                      : 'Published only once verified profiles are approved in Admin Settings.'}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EmployerCta />
    </>
  );
}
