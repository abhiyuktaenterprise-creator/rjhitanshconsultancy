import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated, requireAdminMutation } from '@/lib/auth';
import { sanitizeText, slugify } from '@/lib/security';
import { getJobs, saveJobs, withStoreLock } from '@/lib/store';
import type { JobPosting } from '@/lib/types';

export const runtime = 'nodejs';

function toLines(val: unknown): string[] {
  if (Array.isArray(val)) return val.map((v) => sanitizeText(v, 300)).filter(Boolean);
  if (typeof val === 'string') {
    return val
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 40);
  }
  return [];
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ jobs: await getJobs() });
}

export async function POST(req: NextRequest) {
  const denied = await requireAdminMutation(req);
  if (denied) return denied;
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const title = sanitizeText(body.title, 180);
  if (!title) return NextResponse.json({ error: 'Job title is required.' }, { status: 400 });

  const jobs = await getJobs();
  const baseSlug = slugify(title) || `job-${Date.now()}`;
  let slug = baseSlug;
  let i = 2;
  while (jobs.some((j) => j.slug === slug)) {
    slug = `${baseSlug}-${i++}`;
  }

  const empTypes = ['Full-Time', 'Part-Time', 'Contract', 'Internship'] as const;
  const rawType = sanitizeText(body.employmentType, 40) as JobPosting['employmentType'];
  const employmentType = empTypes.includes(rawType) ? rawType : 'Full-Time';

  const statusVal = sanitizeText(body.status, 20);
  const status: JobPosting['status'] =
    statusVal === 'published' || statusVal === 'closed' ? statusVal : 'draft';

  const now = new Date().toISOString();
  const job: JobPosting = {
    id: crypto.randomUUID(),
    slug,
    title,
    organisation: sanitizeText(body.organisation, 180),
    location: sanitizeText(body.location, 120) || 'India',
    city: sanitizeText(body.city, 80),
    region: sanitizeText(body.region, 80),
    category: sanitizeText(body.category, 100) || 'General',
    employmentType,
    experience: sanitizeText(body.experience, 80),
    salaryRange: sanitizeText(body.salaryRange, 80),
    vacancies: sanitizeText(body.vacancies, 20),
    validThrough: sanitizeText(body.validThrough, 20),
    summary: sanitizeText(body.summary, 320),
    description: sanitizeText(body.description, 6000),
    responsibilities: toLines(body.responsibilities),
    skills: toLines(body.skills),
    qualifications: toLines(body.qualifications),
    status,
    emitJobSchema: Boolean(body.emitJobSchema),
    createdAt: now,
    updatedAt: now,
  };

  await saveJobs([job, ...jobs]);
  return NextResponse.json({ job }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const denied = await requireAdminMutation(req);
  if (denied) return denied;
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const id = sanitizeText(body.id, 80);
  const jobs = await getJobs();
  const idx = jobs.findIndex((j) => j.id === id);
  if (idx === -1) return NextResponse.json({ error: 'Job not found.' }, { status: 404 });

  const existing = jobs[idx];
  const updated: JobPosting = {
    ...existing,
    title: body.title !== undefined ? sanitizeText(body.title, 180) || existing.title : existing.title,
    organisation:
      body.organisation !== undefined ? sanitizeText(body.organisation, 180) : existing.organisation,
    location: body.location !== undefined ? sanitizeText(body.location, 120) : existing.location,
    city: body.city !== undefined ? sanitizeText(body.city, 80) : existing.city,
    region: body.region !== undefined ? sanitizeText(body.region, 80) : existing.region,
    category: body.category !== undefined ? sanitizeText(body.category, 100) : existing.category,
    employmentType:
      body.employmentType !== undefined &&
      ['Full-Time', 'Part-Time', 'Contract', 'Internship'].includes(String(body.employmentType))
        ? (String(body.employmentType) as JobPosting['employmentType'])
        : existing.employmentType,
    experience:
      body.experience !== undefined ? sanitizeText(body.experience, 80) : existing.experience,
    salaryRange:
      body.salaryRange !== undefined ? sanitizeText(body.salaryRange, 80) : existing.salaryRange,
    vacancies:
      body.vacancies !== undefined ? sanitizeText(body.vacancies, 20) : existing.vacancies,
    validThrough:
      body.validThrough !== undefined ? sanitizeText(body.validThrough, 20) : existing.validThrough,
    summary: body.summary !== undefined ? sanitizeText(body.summary, 320) : existing.summary,
    description:
      body.description !== undefined ? sanitizeText(body.description, 6000) : existing.description,
    responsibilities:
      body.responsibilities !== undefined ? toLines(body.responsibilities) : existing.responsibilities,
    skills: body.skills !== undefined ? toLines(body.skills) : existing.skills,
    qualifications:
      body.qualifications !== undefined ? toLines(body.qualifications) : existing.qualifications,
    status:
      body.status === 'draft' || body.status === 'published' || body.status === 'closed'
        ? body.status
        : existing.status,
    emitJobSchema:
      body.emitJobSchema !== undefined ? Boolean(body.emitJobSchema) : existing.emitJobSchema,
    updatedAt: new Date().toISOString(),
  };

  jobs[idx] = updated;
  await saveJobs(jobs);
  return NextResponse.json({ job: updated });
}

export async function DELETE(req: NextRequest) {
  const denied = await requireAdminMutation(req);
  if (denied) return denied;
  const id = req.nextUrl.searchParams.get('id') || '';
  const deleted = await withStoreLock('jobs.json', async () => {
    const jobs = await getJobs();
    const next = jobs.filter((j) => j.id !== id);
    if (next.length === jobs.length) return false;
    await saveJobs(next);
    return true;
  });
  if (!deleted) {
    return NextResponse.json({ error: 'Job not found.' }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
