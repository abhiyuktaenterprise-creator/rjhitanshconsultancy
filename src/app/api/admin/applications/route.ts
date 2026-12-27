import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated, requireAdminMutation } from '@/lib/auth';
import { deleteResumeFile } from '@/lib/resume-vault';
import { sanitizeText } from '@/lib/security';
import { getApplications, saveApplications, withStoreLock } from '@/lib/store';
import type { ApplicationStatus, InterviewMode } from '@/lib/types';

export const runtime = 'nodejs';

const VALID_STATUS: ApplicationStatus[] = [
  'new',
  'reviewed',
  'shortlisted',
  'interview_scheduled',
  'interviewed',
  'selected',
  'contacted',
  'rejected',
  'closed',
];

const VALID_MODES: InterviewMode[] = ['In-Person', 'Video', 'Phone'];

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ applications: await getApplications() });
}

export async function PATCH(req: NextRequest) {
  const denied = await requireAdminMutation(req);
  if (denied) return denied;
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const id = sanitizeText(body.id, 80);
  if (!id) {
    return NextResponse.json({ error: 'Application ID is required.' }, { status: 400 });
  }

  const list = await getApplications();
  const idx = list.findIndex((a) => a.id === id);
  if (idx === -1) return NextResponse.json({ error: 'Not found.' }, { status: 404 });

  const existing = list[idx];
  let nextStatus = existing.status;
  if (body.status !== undefined) {
    if (typeof body.status !== 'string' || !VALID_STATUS.includes(body.status as ApplicationStatus)) {
      return NextResponse.json({ error: 'Invalid status update.' }, { status: 400 });
    }
    nextStatus = body.status as ApplicationStatus;
  }

  let nextMode = existing.interviewMode ?? '';
  if (body.interviewMode !== undefined) {
    const rawMode = sanitizeText(body.interviewMode, 30);
    if (rawMode === '') {
      nextMode = '';
    } else if (VALID_MODES.includes(rawMode as InterviewMode)) {
      nextMode = rawMode as InterviewMode;
    } else {
      return NextResponse.json({ error: 'Invalid interview mode.' }, { status: 400 });
    }
  }

  const nextDate =
    body.interviewDate !== undefined
      ? sanitizeText(body.interviewDate, 20)
      : existing.interviewDate ?? '';
  const nextTime =
    body.interviewTime !== undefined
      ? sanitizeText(body.interviewTime, 20)
      : existing.interviewTime ?? '';
  const nextLocation =
    body.interviewLocation !== undefined
      ? sanitizeText(body.interviewLocation, 300)
      : existing.interviewLocation ?? '';
  const nextNotes =
    body.adminNotes !== undefined
      ? sanitizeText(body.adminNotes, 3000)
      : existing.adminNotes ?? '';

  if (nextDate && !/^\d{4}-\d{2}-\d{2}$/.test(nextDate)) {
    return NextResponse.json({ error: 'Interview date must be YYYY-MM-DD.' }, { status: 400 });
  }
  if (nextTime && !/^\d{2}:\d{2}$/.test(nextTime)) {
    return NextResponse.json({ error: 'Interview time must be HH:MM.' }, { status: 400 });
  }

  const updated = {
    ...existing,
    status: nextStatus,
    interviewDate: nextDate,
    interviewTime: nextTime,
    interviewMode: nextMode,
    interviewLocation: nextLocation,
    adminNotes: nextNotes,
    updatedAt: new Date().toISOString(),
  };

  list[idx] = updated;
  await saveApplications(list);
  return NextResponse.json({ application: updated });
}

export async function DELETE(req: NextRequest) {
  const denied = await requireAdminMutation(req);
  if (denied) return denied;
  const id = req.nextUrl.searchParams.get('id') || '';
  const removed = await withStoreLock('applications.json', async () => {
    const list = await getApplications();
    const target = list.find((a) => a.id === id);
    if (!target) return null;
    await saveApplications(list.filter((a) => a.id !== id));
    return target;
  });
  if (!removed) {
    return NextResponse.json({ error: 'Application not found.' }, { status: 404 });
  }
  await deleteResumeFile(removed.resumeStoredName);
  return NextResponse.json({ ok: true });
}
