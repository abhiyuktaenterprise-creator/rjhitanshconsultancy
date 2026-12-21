import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ApplicationForm from '@/components/ApplicationForm';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildJobPostingJsonLd } from '@/lib/seo';
import { getJobBySlug, getSettings } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job || job.status !== 'published') return { title: 'Opportunity Not Found' };
  return {
    title: job.title,
    description: job.summary || job.description.slice(0, 155),
    alternates: { canonical: `/careers/${job.slug}` },
  };
}

export default async function JobDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [job, settings] = await Promise.all([getJobBySlug(slug), getSettings()]);
  if (!job || job.status !== 'published') notFound();

  const jsonLd = buildJobPostingJsonLd(job, settings);

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs current={job.title} trail={[{ label: 'Careers', href: '/careers' }]} />
          <span className="eyebrow">{job.category || 'Open Position'}</span>
          <h1>{job.title}</h1>
          <p>{[job.location, job.employmentType, job.experience].filter(Boolean).join(' · ')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="job-detail-layout">
            <article className="prose">
              <h2>Role Overview</h2>
              <p style={{ whiteSpace: 'pre-line' }}>{job.description || job.summary}</p>

              {job.responsibilities.length > 0 && (
                <>
                  <h2>Key Responsibilities</h2>
                  <ul>
                    {job.responsibilities.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </>
              )}

              {job.skills.length > 0 && (
                <>
                  <h2>Required Skills</h2>
                  <ul>
                    {job.skills.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </>
              )}

              {job.qualifications.length > 0 && (
                <>
                  <h2>Qualifications</h2>
                  <ul>
                    {job.qualifications.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </>
              )}
            </article>

            <aside>
              <div className="job-spec-box">
                <ul className="job-spec-list">
                  {job.organisation && <li><strong>Organisation</strong>{job.organisation}</li>}
                  {job.location && <li><strong>Location</strong>{job.location}</li>}
                  <li><strong>Employment Type</strong>{job.employmentType}</li>
                  {job.experience && <li><strong>Experience</strong>{job.experience}</li>}
                  {job.salaryRange && <li><strong>Compensation</strong>{job.salaryRange}</li>}
                  {job.vacancies && <li><strong>Vacancies</strong>{job.vacancies}</li>}
                  {job.validThrough && <li><strong>Apply Before</strong>{job.validThrough}</li>}
                </ul>
                <a className="btn btn--primary" style={{ width: '100%', marginTop: 20 }} href="#apply-now">
                  Apply Now
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--light" id="apply-now">
        <div className="container container--narrow">
          <span className="eyebrow">Candidate Application</span>
          <h2>Apply for This Position</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 28 }}>
            Upload your latest resume in PDF, DOC, or DOCX format (up to 5 MB). Submissions are
            stored privately and reviewed only by authorised personnel.
          </p>
          <div className="card">
            <ApplicationForm jobId={job.id} preferredRole={job.title} />
          </div>
        </div>
      </section>
    </>
  );
}
