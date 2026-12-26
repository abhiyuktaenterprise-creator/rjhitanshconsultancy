import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getIndustries, getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Industries We Serve',
  description: 'HR recruitment, placement, and payroll support across Banking, Hospitality, Manufacturing, IT, Retail, Healthcare, Logistics, and Education.',
  alternates: { canonical: '/industries' },
};

export default async function IndustriesPage() {
  const [settings, all] = await Promise.all([getSettings(), getIndustries()]);
  const confirmed = settings.showIndustries ? all.filter((i) => i.status === 'published') : [];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="Industries" />
          <span className="eyebrow">Industries We Serve</span>
          <h1>Sectors we hire across</h1>
          <p>
            White-collar, blue-collar, and permanent recruitment — plus payroll services — Pan India
            across Banking, Hospitality, Manufacturing, IT, Retail, Healthcare, Logistics, and
            Education.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          {confirmed.length > 0 ? (
            <div className="grid-4">
              {confirmed.map((item) => (
                <div className="industry-card" key={item.id}>
                  <h3>{item.name}</h3>
                  {item.summary && <p>{item.summary}</p>}
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>Confirmed Industry List Being Finalised</h3>
              <p>
                To keep our corporate profile accurate, industry categories remain configurable in
                the Admin Console and are published only after confirmation.
              </p>
              <Link className="btn btn--primary" href="/contact-us">
                Contact Our Team
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
