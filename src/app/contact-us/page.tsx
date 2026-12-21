import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactSection from '@/components/ContactSection';
import { getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with RJHITANSH Consultancies Private Limited in Jaipur, Rajasthan.',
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
          <h1>Contact Us</h1>
          <p>
            Connect with RJHITANSH Consultancies Private Limited for business consultancy, employer
            enquiries, or general correspondence.
          </p>
        </div>
      </section>
      <ContactSection settings={settings} />
    </>
  );
}
