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
        <div className="container container--narrow">
          <div className="card">
            <ApplicationForm />
          </div>
        </div>
      </section>
    </>
  );
}
