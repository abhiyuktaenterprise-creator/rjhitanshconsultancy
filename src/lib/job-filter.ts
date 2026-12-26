import type { JobPosting } from './types';

export interface JobFilterParams {
  q?: string;
  location?: string;
  category?: string;
  type?: string;
}

function normalize(val: string): string {
  return val.trim().toLowerCase().replace(/\s+/g, ' ');
}

function tokenizeQuery(q: string): string[] {
  return normalize(q)
    .split(/[\s,;/]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

export function getLocationSuggestions(jobs: JobPosting[]): string[] {
  const seen = new Set<string>();
  const add = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    seen.add(clean);
  };
  for (const job of jobs) {
    add(job.location);
    add(job.city);
    add(job.region);
  }
  if (jobs.length > 0) {
    add('Pan India');
    add('India');
  }
  return Array.from(seen).sort((a, b) => a.localeCompare(b));
}

export function filterJobs(jobs: JobPosting[], params: JobFilterParams): JobPosting[] {
  const tokens = params.q ? tokenizeQuery(params.q) : [];
  const loc = params.location ? normalize(params.location) : '';
  const cat = params.category ? normalize(params.category) : '';
  const type = params.type ? normalize(params.type) : '';

  const isPanIndiaQuery =
    loc === 'india' || loc === 'pan india' || loc === 'pan-india' || loc === 'all india';

  return jobs.filter((job) => {
    if (tokens.length > 0) {
      const haystack = normalize(
        [
          job.title,
          job.organisation,
          job.summary,
          job.description,
          job.category,
          job.location,
          job.city,
          job.region,
          job.employmentType,
          job.experience,
          ...job.skills,
          ...job.qualifications,
          ...job.responsibilities,
        ].join(' ')
      );
      if (!tokens.every((token) => haystack.includes(token))) {
        return false;
      }
    }

    if (loc) {
      const locHaystack = normalize([job.location, job.city, job.region].join(' '));
      if (isPanIndiaQuery) {
        // Roles posted on this Pan-India portal match India / Pan India unless explicitly empty isn't an issue.
        if (!locHaystack && !job.location) {
          return true;
        }
      } else if (!locHaystack.includes(loc)) {
        return false;
      }
    }

    if (cat && normalize(job.category) !== cat) {
      return false;
    }

    if (type && normalize(job.employmentType) !== type) {
      return false;
    }

    return true;
  });
}
