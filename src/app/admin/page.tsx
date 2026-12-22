import type { Metadata } from 'next';
import AdminDashboard from '@/components/AdminDashboard';
import { getAdminPassword, isAdminAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Console',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const configured = Boolean(getAdminPassword());

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Restricted Console</span>
          <h1>RJHITANSH Admin Portal</h1>
          <p>
            Manage jobs, candidate applications, private resume downloads, employer enquiries, and
            service/industry settings.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <AdminDashboard initialAuthed={authenticated} envConfigured={configured} />
        </div>
      </section>
    </>
  );
}
