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
  tagline: 'Connecting the Right Talent With Growing Businesses.',
  cin: 'U70200RJ2025PTC103187',
  address:
    'Shyam Greens Baksawala, PN 161 A, Vatika Road Shri, Sanganer Bazar, Sanganer, Jaipur, Rajasthan 302029',
  contactEmail: '',
  contactPhone: '',
  linkedinUrl: '',
  addressVerified: false,
  mapsEmbedUrl: '',
  hrVerticalApproved: true,
  showIndustries: true,
  showLeadership: false,
  retentionDays: 365,
  grievanceOfficer: '',
};

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'svc-manpower-recruitment',
    title: 'Manpower Recruitment',
    vertical: 'hr',
    summary:
      'Pan-India hiring across executive search, volume hiring, and IT & non-IT roles backed by structured screening and cultural-fit evaluation.',
    status: 'published',
    order: 1,
  },
  {
    id: 'svc-placement-services',
    title: 'Placement Services',
    vertical: 'hr',
    summary:
      'Dedicated placement support connecting qualified candidates with suitable opportunities through resume review, screening, and interview coordination.',
    status: 'published',
    order: 2,
  },
  {
    id: 'svc-payroll-management',
    title: 'Payroll Services',
    vertical: 'hr',
    summary:
      'Structured monthly payroll processing, attendance-linked pay coordination, payslip administration, and statutory compliance coordination.',
    status: 'published',
    order: 3,
  },
  {
    id: 'svc-job-placement',
    title: 'Job Placement & HR Consultancy',
    vertical: 'hr',
    summary:
      'Connecting qualified candidates with matching opportunities alongside practical HR guidance for growing businesses across India.',
    status: 'published',
    order: 4,
  },
  {
    id: 'svc-talent-solutions',
    title: 'Talent Solutions',
    vertical: 'hr',
    summary:
      'Role definition, active candidate sourcing, screening, shortlisting, and structured interview coordination.',
    status: 'published',
    order: 5,
  },
  {
    id: 'svc-permanent-hiring',
    title: 'Permanent Hiring',
    vertical: 'hr',
    summary:
      'Focused full-time placement solutions built for long-term team stability and cultural alignment.',
    status: 'published',
    order: 6,
  },
];

export const DEFAULT_INDUSTRIES: IndustryItem[] = [
  {
    id: 'ind-banking',
    name: 'Banking & Financial Services',
    summary: 'Branch operations, relationship management, accounts, and back-office hiring.',
    status: 'published',
    order: 1,
  },
  {
    id: 'ind-hospitality',
    name: 'Hospitality & Tourism',
    summary: 'Hotels, front office, F&B service, housekeeping, kitchen, and operations talent.',
    status: 'published',
    order: 2,
  },
  {
    id: 'ind-manufacturing',
    name: 'Manufacturing & Industrial',
    summary: 'Plant operations, technicians, quality, production, and supervisory staffing.',
    status: 'published',
    order: 3,
  },
  {
    id: 'ind-it',
    name: 'Information Technology (IT)',
    summary: 'Software, IT support, digital operations, and technical team recruitment.',
    status: 'published',
    order: 4,
  },
  {
    id: 'ind-retail',
    name: 'Retail & Consumer Goods',
    summary: 'Store teams, sales executives, merchandising, and regional management roles.',
    status: 'published',
    order: 5,
  },
  {
    id: 'ind-healthcare',
    name: 'Healthcare & Pharmaceuticals',
    summary: 'Hospital administration, support staff, medical sales, and clinical coordination.',
    status: 'published',
    order: 6,
  },
  {
    id: 'ind-logistics',
    name: 'Logistics & Supply Chain',
    summary: 'Warehouse teams, dispatch coordination, fleet operations, and procurement staff.',
    status: 'published',
    order: 7,
  },
  {
    id: 'ind-education',
    name: 'Education & Training',
    summary: 'Academic, administrative, counselling, and institutional operations talent.',
    status: 'published',
    order: 8,
  },
];

async function ensureDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

// Per-file async mutex so concurrent read-modify-write requests do not clobber each other.
const writeQueues = new Map<string, Promise<void>>();

export async function withStoreLock<T>(fileName: string, fn: () => Promise<T>): Promise<T> {
  const prev = writeQueues.get(fileName) ?? Promise.resolve();
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const chained = prev.then(() => gate);
  writeQueues.set(fileName, chained);
  await prev;
  try {
    return await fn();
  } finally {
    release();
    if (writeQueues.get(fileName) === chained) {
      writeQueues.delete(fileName);
    }
  }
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
  const tmpPath = `${fullPath}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2)}.tmp`;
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

// Services (HR, Recruitment & Payroll; published by default and editable in /admin)
export async function getServices(): Promise<ServiceItem[]> {
  return readJson<ServiceItem[]>('services.json', DEFAULT_SERVICES);
}
export async function saveServices(items: ServiceItem[]): Promise<void> {
  await writeJson('services.json', items);
}

// Industries (pre-populated with core recruitment sectors; editable in /admin)
export async function getIndustries(): Promise<IndustryItem[]> {
  return readJson<IndustryItem[]>('industries.json', DEFAULT_INDUSTRIES);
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
