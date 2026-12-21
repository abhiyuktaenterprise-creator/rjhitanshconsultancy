import Link from 'next/link';
import type { JobPosting } from '@/lib/types';

export default function JobCard({ job }: { job: JobPosting }) {
  return (
    <article className="job-card">
      <span className="job-card__badge">{job.employmentType}</span>
      <h3>
        <Link href={`/careers/${job.slug}`}>{job.title}</Link>
      </h3>
      <div className="job-card__meta">
        {job.location && <span>{job.location}</span>}
        {job.experience && <span>{job.experience}</span>}
      </div>
      <p>{job.summary || job.description.slice(0, 140)}</p>
      <div className="job-card__actions">
        <Link className="btn btn--outline btn--sm" href={`/careers/${job.slug}`}>
          View Details
        </Link>
        <Link className="btn btn--primary btn--sm" href={`/careers/${job.slug}#apply-now`}>
          Apply Now
        </Link>
      </div>
    </article>
  );
}
