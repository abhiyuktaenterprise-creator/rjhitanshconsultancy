import type { Metadata } from 'next';
import ApplicationForm from '@/components/ApplicationForm';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Submit Resume',
  description: 'Submit your resume securely for general consideration at RJHITANSH Consultancies Private Limited.',
  alternates: { canonical: '/submit-resume' },
};

export default function SubmitResumePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="Submit Resume" />
          <span className="eyebrow">Candidates</span>
          <h1>Submit Your Resume</h1>
          <p>
            Even if you do not see an immediate opening that matches your background, share your CV
            securely for future relevance.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="contact-grid">
            <div className="prose">
              <span className="eyebrow">How We Support Candidates</span>
              <h2>What happens after you upload</h2>
              <p>
                Your profile goes directly into a private, non-public vault. We review submissions
                against real, active briefs rather than adding your details to public job boards.
              </p>
              <div className="mvv-stack">
                <div className="mvv-item">
                  <h3>01 · Private storage</h3>
                  <p>Accepted formats: PDF, DOC, or DOCX (up to 5 MB). Accessible only to authorised reviewers.</p>
                </div>
                <div className="mvv-item">
                  <h3>02 · Honest fit review</h3>
                  <p>If your background aligns with a confirmed opening or upcoming brief, our team reaches out directly.</p>
                </div>
                <div className="mvv-item">
                  <h3>03 · Clear expectations</h3>
                  <p>Submitting a resume keeps you in view for future relevance without automated spam or unrealistic promises.</p>
                </div>
              </div>
            </div>

            <div className="card">
              <ApplicationForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
