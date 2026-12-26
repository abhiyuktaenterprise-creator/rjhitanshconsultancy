import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import JobCard from '@/components/JobCard';
import { filterJobs, getLocationSuggestions } from '@/lib/job-filter';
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
  const locations = getLocationSuggestions(all);
  const categories = Array.from(new Set(all.map((j) => j.category).filter(Boolean))).sort();
  const types = ['Full-Time', 'Part-Time', 'Contract', 'Internship'];

  const filtered = filterJobs(all, { q, location: loc, category: cat, type });
  const hasFilters = Boolean(q || loc || cat || type);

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
              <input
                id="job-loc"
                name="location"
                type="text"
                list="job-loc-list"
                defaultValue={loc}
                placeholder="e.g., India, Mumbai, Delhi"
              />
              <datalist id="job-loc-list">
                {locations.map((l) => (
                  <option key={l} value={l} />
                ))}
              </datalist>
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

          {hasFilters && (
            <div className="filter-summary" role="status" aria-live="polite">
              <span>
                Showing <strong>{filtered.length}</strong> of <strong>{all.length}</strong>{' '}
                published {all.length === 1 ? 'role' : 'roles'}
              </span>
              <div className="filter-summary__chips">
                {q && <span className="filter-chip">Keyword: {q}</span>}
                {loc && <span className="filter-chip">Location: {loc}</span>}
                {cat && <span className="filter-chip">Category: {cat}</span>}
                {type && <span className="filter-chip">Type: {type}</span>}
                <Link href="/careers" className="filter-clear">Clear filters</Link>
              </div>
            </div>
          )}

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
                {hasFilters && all.length > 0 ? (
                  <>
                    <h3>No roles match your current search.</h3>
                    <p>
                      Try broadening your keyword or location, clear filters to browse all open
                      roles, or submit your resume for confidential consideration.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                      <Link className="btn btn--primary" href="/careers">
                        Clear Filters
                      </Link>
                      <Link className="btn btn--outline" href="/submit-resume">
                        Submit Your Resume
                      </Link>
                    </div>
                  </>
                ) : hasFilters ? (
                  <>
                    <h3>No open roles are published yet for this search.</h3>
                    <p>
                      There are currently no published openings on the job board. Please submit
                      your resume so our team can reach out as soon as a matching role opens.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                      <Link className="btn btn--primary" href="/submit-resume">
                        Submit Your Resume
                      </Link>
                      <Link className="btn btn--outline" href="/careers">
                        Clear Search
                      </Link>
                    </div>
                  </>
                ) : (
                  <>
                    <h3>There are no current openings listed.</h3>
                    <p>
                      Please check back soon for future opportunities, or submit your resume for
                      confidential consideration.
                    </p>
                    <Link className="btn btn--primary" href="/submit-resume">
                      Submit Your Resume
                    </Link>
                  </>
                )}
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
