import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type {
  ApplicationRecord,
  ContactMessage,
  EmployerEnquiry,
  IndustryItem,
  JobPosting,
  ServiceItem,
  SiteSettings,
} from './types';

const DATA_DIR =
  process.env.VERCEL === '1'
    ? path.join(os.tmpdir(), 'rjh-data')
    : path.join(process.cwd(), 'data');

export const DEFAULT_SETTINGS: SiteSettings = {
  companyName: 'RJHITANSH CONSULTANCIES PRIVATE LIMITED',
  brandShort: 'RJHITANSH',
  tagline: 'Building Better Businesses. Connecting the Right People.',
  cin: 'U70200RJ2025PTC103187',
  address:
    'Shyam Greens Baksawala, PN 161 A, Vatika Road Shri, Sanganer Bazar, Sanganer, Jaipur, Rajasthan 302029',
  contactEmail: '',
  contactPhone: '',
  linkedinUrl: '',
  addressVerified: false,
  mapsEmbedUrl: '',
  hrVerticalApproved: false,
  showIndustries: false,
  showLeadership: false,
  retentionDays: 365,
  grievanceOfficer: '',
};

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'svc-biz-advisory',
    title: 'Business Advisory',
    vertical: 'management',
    summary:
      'Structured advisory support to strengthen leadership decisions and commercial governance.',
    status: 'draft',
    order: 1,
  },
  {
    id: 'svc-mgmt-planning',
    title: 'Management Planning',
    vertical: 'management',
    summary:
      'Practical planning frameworks aligned to organisational objectives and accountability.',
    status: 'draft',
    order: 2,
  },
  {
    id: 'svc-ops-improvement',
    title: 'Operational Improvement',
    vertical: 'management',
    summary:
      'Process clarity and workflow refinement focused on dependable day-to-day execution.',
    status: 'draft',
    order: 3,
  },
  {
    id: 'svc-biz-strategy',
    title: 'Business Strategy',
    vertical: 'management',
    summary: 'Forward-looking strategic analysis to guide sustainable business growth.',
    status: 'draft',
    order: 4,
  },
  {
    id: 'svc-talent-sourcing',
    title: 'Talent Sourcing',
    vertical: 'hr',
    summary: 'Targeted identification of relevant candidates aligned with role expectations.',
    status: 'draft',
    order: 5,
  },
  {
    id: 'svc-recruitment-support',
    title: 'Recruitment Support',
    vertical: 'hr',
    summary: 'Structured coordination across hiring stages from brief definition to shortlist.',
    status: 'draft',
    order: 6,
  },
  {
    id: 'svc-candidate-screening',
    title: 'Candidate Screening',
    vertical: 'hr',
    summary: 'Consistent profile evaluation to support informed employer hiring decisions.',
    status: 'draft',
    order: 7,
  },
  {
    id: 'svc-staffing-support',
    title: 'Staffing Support',
    vertical: 'hr',
    summary: 'Flexible workforce support subject to approved engagement scope.',
    status: 'draft',
    order: 8,
  },
];

async function ensureDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJson<T>(fileName: string, fallback: T): Promise<T> {
  const fullPath = path.join(DATA_DIR, fileName);
  try {
    const raw = await fs.readFile(fullPath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson<T>(fileName: string, value: T): Promise<void> {
  await ensureDir();
  const fullPath = path.join(DATA_DIR, fileName);
  const tmpPath = `${fullPath}.${Date.now()}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(value, null, 2), 'utf-8');
  await fs.rename(tmpPath, fullPath);
}

// Settings
export async function getSettings(): Promise<SiteSettings> {
  const saved = await readJson<Partial<SiteSettings>>('settings.json', {});
  return { ...DEFAULT_SETTINGS, ...saved };
}
export async function saveSettings(next: Partial<SiteSettings>): Promise<SiteSettings> {
  const merged = { ...(await getSettings()), ...next };
  await writeJson('settings.json', merged);
  return merged;
}

// Services (MOA-gated; all default to draft)
export async function getServices(): Promise<ServiceItem[]> {
  return readJson<ServiceItem[]>('services.json', DEFAULT_SERVICES);
}
export async function saveServices(items: ServiceItem[]): Promise<void> {
  await writeJson('services.json', items);
}

// Industries (empty until admin configures & approves)
export async function getIndustries(): Promise<IndustryItem[]> {
  return readJson<IndustryItem[]>('industries.json', []);
}
export async function saveIndustries(items: IndustryItem[]): Promise<void> {
  await writeJson('industries.json', items);
}

// Jobs (empty by default so no fake vacancies appear at launch)
export async function getJobs(): Promise<JobPosting[]> {
  return readJson<JobPosting[]>('jobs.json', []);
}
export async function getPublishedJobs(): Promise<JobPosting[]> {
  const jobs = await getJobs();
  return jobs
    .filter((j) => j.status === 'published')
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
export async function getJobBySlug(slug: string): Promise<JobPosting | null> {
  const jobs = await getJobs();
  return jobs.find((j) => j.slug === slug) ?? null;
}
export async function saveJobs(items: JobPosting[]): Promise<void> {
  await writeJson('jobs.json', items);
}

// Applications
export async function getApplications(): Promise<ApplicationRecord[]> {
  return readJson<ApplicationRecord[]>('applications.json', []);
}
export async function saveApplications(items: ApplicationRecord[]): Promise<void> {
  await writeJson('applications.json', items);
}

// Employer Enquiries
export async function getEnquiries(): Promise<EmployerEnquiry[]> {
  return readJson<EmployerEnquiry[]>('enquiries.json', []);
}
export async function saveEnquiries(items: EmployerEnquiry[]): Promise<void> {
  await writeJson('enquiries.json', items);
}

// Contact Messages
export async function getMessages(): Promise<ContactMessage[]> {
  return readJson<ContactMessage[]>('messages.json', []);
}
export async function saveMessages(items: ContactMessage[]): Promise<void> {
  await writeJson('messages.json', items);
}
