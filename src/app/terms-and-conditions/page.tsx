import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms of website use for RJHITANSH Consultancies Private Limited.',
  alternates: { canonical: '/terms-and-conditions' },
};

export default async function TermsPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="Terms & Conditions" />
          <span className="eyebrow">Legal &amp; Governance</span>
          <h1>Terms &amp; Conditions</h1>
          <p>{settings.companyName} · CIN: {settings.cin}</p>
        </div>
      </section>
      <section className="section">
        <div className="container container--narrow prose">
          <div className="draft-banner">
            Legal Review Note: Please have these baseline terms reviewed by your legal advisor
            prior to public launch.
          </div>
          <h2>1. Website Purpose</h2>
          <p>
            This website provides corporate information about {settings.companyName} and enables
            general enquiries, employer hiring submissions, and candidate applications.
          </p>
          <h2>2. No Guarantee of Engagement or Placement</h2>
          <p>
            Submitting a resume, application, or employer enquiry does not constitute an offer of
            employment, agency contract, or guaranteed placement. All engagements are subject to
            separate written confirmation.
          </p>
          <h2>3. Accuracy of Submissions</h2>
          <p>
            Users confirm that information and documents submitted through website forms are
            accurate, lawful, and free from malicious software.
          </p>
          <h2>4. Intellectual Property</h2>
          <p>
            The RJHITANSH name, corporate emblem, and website content remain the property of{' '}
            {settings.companyName} and may not be reproduced without written permission.
          </p>
          <h2>5. Governing Law</h2>
          <p>
            These terms are governed by the laws of India, with jurisdiction in Jaipur, Rajasthan.
          </p>
        </div>
      </section>
    </>
  );
}
