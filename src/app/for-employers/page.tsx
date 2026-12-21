import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmployerEnquiryForm from '@/components/EmployerEnquiryForm';

export const metadata: Metadata = {
  title: 'For Employers',
  description: 'Make your next hire with a clearer brief — share your organisation’s hiring requirement.',
  alternates: { canonical: '/for-employers' },
};

export default function ForEmployersPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="For Employers" />
          <span className="eyebrow">For Employers</span>
          <h1>Make your next hire with a clearer brief.</h1>
          <p>
            Share the role, capabilities, and timing your organisation is considering. Our team
            reviews every enquiry carefully before confirming scope and next steps.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="contact-grid">
            <div className="prose">
              <span className="eyebrow">Employer Enquiries</span>
              <h2>Tell us what your team needs</h2>
              <p>
                Share a few details about your organisation and hiring requirement. A
                representative will review your brief and follow up directly to discuss scope.
              </p>
              <div className="mvv-stack">
                <div className="mvv-item">
                  <h3>01 · Understand the role</h3>
                  <p>Clarify responsibilities, required capabilities, and organisational context.</p>
                </div>
                <div className="mvv-item">
                  <h3>02 · Agree clear scope</h3>
                  <p>Align on realistic timelines, confidentiality, and process ownership.</p>
                </div>
                <div className="mvv-item">
                  <h3>03 · Focused follow-through</h3>
                  <p>Steady, respectful communication across every stage of the brief.</p>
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
