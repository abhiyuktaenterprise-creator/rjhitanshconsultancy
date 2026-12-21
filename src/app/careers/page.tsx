import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import JobCard from '@/components/JobCard';
import { getPublishedJobs } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Careers & Open Positions',
  description: 'Explore published opportunities or submit your resume securely with RJHITANSH Consultancies Private Limited.',
  alternates: { canonical: '/careers' },
};

const PER_PAGE = 9;

export default async function CareersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const q = typeof sp.q === 'string' ? sp.q.trim() : '';
  const loc = typeof sp.location === 'string' ? sp.location.trim() : '';
  const cat = typeof sp.category === 'string' ? sp.category.trim() : '';
  const type = typeof sp.type === 'string' ? sp.type.trim() : '';
  const page = Math.max(1, Number(typeof sp.page === 'string' ? sp.page : '1') || 1);

  const all = await getPublishedJobs();
  const locations = Array.from(new Set(all.map((j) => j.location).filter(Boolean))).sort();
  const categories = Array.from(new Set(all.map((j) => j.category).filter(Boolean))).sort();
  const types = ['Full-Time', 'Part-Time', 'Contract', 'Internship'];

  const filtered = all.filter((j) => {
    if (q && !`${j.title} ${j.summary} ${j.description}`.toLowerCase().includes(q.toLowerCase())) {
      return false;
    }
    if (loc && !j.location.toLowerCase().includes(loc.toLowerCase())) return false;
    if (cat && j.category.toLowerCase() !== cat.toLowerCase()) return false;
    if (type && j.employmentType !== type) return false;
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageJobs = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  function pageHref(p: number): string {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (loc) params.set('location', loc);
    if (cat) params.set('category', cat);
    if (type) params.set('type', type);
    if (p > 1) params.set('page', String(p));
    const qs = params.toString();
    return qs ? `/careers?${qs}` : '/careers';
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current="Careers" />
          <span className="eyebrow">Opportunities</span>
          <h1>Find a role that fits your next step</h1>
          <p>
            Explore opportunities shared by RJHITANSH and review each role’s requirements before
            applying, or submit your resume for confidential future consideration.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <form method="get" action="/careers" className="filter-bar" role="search" aria-label="Filter jobs">
            <div className="form-field">
              <label htmlFor="job-q">Search Role</label>
              <input id="job-q" name="q" type="search" defaultValue={q} placeholder="Title, skill, or role" />
            </div>
            <div className="form-field">
              <label htmlFor="job-loc">Location</label>
              <select id="job-loc" name="location" defaultValue={loc}>
                <option value="">All Locations</option>
                {locations.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="job-cat">Category</label>
              <select id="job-cat" name="category" defaultValue={cat}>
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="job-type">Employment Type</label>
              <select id="job-type" name="type" defaultValue={type}>
                <option value="">All Types</option>
                {types.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn--primary">Filter Jobs</button>
          </form>

          {pageJobs.length > 0 ? (
            <>
              <div className="grid-3">
                {pageJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>

              {totalPages > 1 && (
                <nav className="pagination" aria-label="Jobs pagination">
                  {safePage > 1 && (
                    <Link className="page-numbers" href={pageHref(safePage - 1)}>
                      &larr; Previous
                    </Link>
                  )}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <Link
                      key={n}
                      className={`page-numbers${n === safePage ? ' current' : ''}`}
                      href={pageHref(n)}
                    >
                      {n}
                    </Link>
                  ))}
                  {safePage < totalPages && (
                    <Link className="page-numbers" href={pageHref(safePage + 1)}>
                      Next &rarr;
                    </Link>
                  )}
                </nav>
              )}
            </>
          ) : (
            <>
              <div className="empty-state">
                <h3>There are no current openings listed.</h3>
                <p>
                  Please check back soon for future opportunities, or submit your resume for
                  confidential consideration.
                </p>
                <Link className="btn btn--primary" href="/submit-resume">
                  Submit Your Resume
                </Link>
              </div>
              <div className="pathway-cards">
                <div className="pathway-card">
                  <h3>For Candidates</h3>
                  <p>Share your PDF, DOC, or DOCX resume once through our secure private vault for relevant future roles.</p>
                  <Link className="text-link" href="/submit-resume">Submit Resume <span className="arrow" aria-hidden="true">&rarr;</span></Link>
                </div>
                <div className="pathway-card pathway-card--gold">
                  <h3>For Employers</h3>
                  <p>Have a role to define or hiring brief to discuss? Tell us what your team needs and confirm scope directly.</p>
                  <Link className="text-link" href="/for-employers">Discuss a Hiring Need <span className="arrow" aria-hidden="true">&rarr;</span></Link>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
