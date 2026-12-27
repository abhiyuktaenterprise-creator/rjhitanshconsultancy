import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Data handling, resume vault security, and privacy notice for RJHITANSH Consultancies Private Limited.',
  alternates: { canonical: '/privacy-policy' },
};

export default async function PrivacyPolicyPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="Privacy Policy" />
          <span className="eyebrow">Legal &amp; Governance</span>
          <h1>Privacy Policy</h1>
          <p>{settings.companyName} · CIN: {settings.cin}</p>
        </div>
      </section>
      <section className="section">
        <div className="container container--narrow prose">
          <div className="draft-banner">
            Legal Review Note: Please have this baseline privacy notice reviewed by your legal
            advisor prior to public launch.
          </div>
          <h2>1. Information We Collect</h2>
          <p>
            When you submit a contact enquiry, employer hiring requirement, job application, or
            general resume, we collect only the details you voluntarily provide—such as your name,
            email address, phone number, location, work experience, enquiry message, and uploaded
            resume file.
          </p>
          <h2>2. How We Use Information</h2>
          <ul>
            <li>Respond to recruitment, payroll, and general enquiries.</li>
            <li>Evaluate candidate profiles against relevant opportunities.</li>
            <li>Review and respond to employer hiring requirements.</li>
            <li>Protect our forms and systems against spam or misuse.</li>
          </ul>
          <h2>3. Security &amp; Resume Storage</h2>
          <p>
            Uploaded resumes (PDF, DOC, DOCX, max 5 MB) undergo server-side validation and are
            stored outside direct public web access with randomised filenames. Only authorised
            administrators can download submitted documents through authenticated sessions.
          </p>
          <h2>4. Data Retention</h2>
          <p>
            Submitted candidate data and resumes are retained for up to {settings.retentionDays}{' '}
            days (or as configured by the company) unless deletion is requested earlier.
          </p>
          <h2>5. Your Rights &amp; Contact</h2>
          <p>
            To request access, correction, or deletion of your submitted personal data, write to
            our registered office: {settings.address}.
            {settings.grievanceOfficer ? ` Grievance Officer: ${settings.grievanceOfficer}.` : ''}
          </p>
        </div>
      </section>
    </>
  );
}
