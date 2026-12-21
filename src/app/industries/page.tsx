import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getIndustries, getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Industries',
  description: 'Confirmed industry categories published by RJHITANSH Consultancies Private Limited.',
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
          <span className="eyebrow">Sector Focus</span>
          <h1>Business contexts we may support</h1>
          <p>
            Management and people-related questions arise across sectors. Only formally confirmed
            industry categories are published here.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          {confirmed.length > 0 ? (
            <div className="grid-3">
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
