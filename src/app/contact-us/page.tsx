import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactSection from '@/components/ContactSection';
import { getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with RJHITANSH Consultancies Private Limited — serving organisations across India.',
  alternates: { canonical: '/contact-us' },
};

export default async function ContactUsPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="Contact Us" />
          <span className="eyebrow">Get in Touch</span>
          <h1>Start with a conversation</h1>
          <p>
            Share your hiring requirement, payroll scope, or career enquiry. Our team will review
            your message and follow up directly.
          </p>
        </div>
      </section>
      <ContactSection settings={settings} />
    </>
  );
}
