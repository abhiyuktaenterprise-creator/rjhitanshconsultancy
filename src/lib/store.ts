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
    id: 'svc-biz-direction',
    title: 'Business Direction and Planning',
    vertical: 'management',
    summary:
      'Facilitate a structured review of objectives, priorities, constraints, and practical next steps.',
    status: 'draft',
    order: 1,
  },
  {
    id: 'svc-org-clarity',
    title: 'Organisation and Role Clarity',
    vertical: 'management',
    summary:
      'Review how responsibilities and decision-making are arranged, identifying areas for sharper alignment.',
    status: 'draft',
    order: 2,
  },
  {
    id: 'svc-process-review',
    title: 'Process and Operating Review',
    vertical: 'management',
    summary:
      'Examine selected business processes to surface friction points and practical improvement opportunities.',
    status: 'draft',
    order: 3,
  },
  {
    id: 'svc-growth-planning',
    title: 'Growth and Implementation Planning',
    vertical: 'management',
    summary:
      'Translate agreed priorities into a sequenced action plan with clear ownership and review points.',
    status: 'draft',
    order: 4,
  },
  {
    id: 'svc-role-definition',
    title: 'Recruitment Brief and Role Definition',
    vertical: 'hr',
    summary:
      'Clarify the role, responsibilities, required capabilities, and selection criteria with the hiring team.',
    status: 'draft',
    order: 5,
  },
  {
    id: 'svc-sourcing-shortlisting',
    title: 'Candidate Sourcing and Shortlisting',
    vertical: 'hr',
    summary:
      'Identify and present relevant candidate profiles aligned against an agreed role brief.',
    status: 'draft',
    order: 6,
  },
  {
    id: 'svc-interview-coordination',
    title: 'Interview Coordination',
    vertical: 'hr',
    summary:
      'Structured coordination across interview stages and communication between hiring teams and candidates.',
    status: 'draft',
    order: 7,
  },
  {
    id: 'svc-hr-process-advisory',
    title: 'HR Process Advisory',
    vertical: 'hr',
    summary:
      'Focused review of selected people processes and internal documentation within agreed advisory scope.',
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
