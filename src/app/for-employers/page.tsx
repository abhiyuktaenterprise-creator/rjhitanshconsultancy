import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmployerEnquiryForm from '@/components/EmployerEnquiryForm';

export const metadata: Metadata = {
  title: 'For Employers',
  description: 'Submit your hiring requirement to RJHITANSH Consultancies Private Limited.',
  alternates: { canonical: '/for-employers' },
};

export default function ForEmployersPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="For Employers" />
          <span className="eyebrow">For Employers</span>
          <h1>Looking for the Right Talent?</h1>
          <p>
            Tell us about your hiring requirements and let us understand how we can support your
            organisation.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="contact-grid">
            <div className="prose">
              <span className="eyebrow">Employer Enquiries</span>
              <h2>Share Your Requirement</h2>
              <p>
                Provide a brief summary of the role, team context, and expected timelines. Our team
                reviews every enquiry carefully and confirms scope before proceeding.
              </p>
              <div className="mvv-stack">
                <div className="mvv-item">
                  <h3>01 · Requirement Discovery</h3>
                  <p>Understand role expectations, organisation culture, and business priorities.</p>
                </div>
                <div className="mvv-item">
                  <h3>02 · Transparent Scope</h3>
                  <p>Clear communication on feasibility, deliverables, and confidentiality terms.</p>
                </div>
                <div className="mvv-item">
                  <h3>03 · Focused Coordination</h3>
                  <p>Thoughtful follow-through aligned to your internal hiring process.</p>
                </div>
              </div>
            </div>

            <div className="card">
              <EmployerEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
