import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { getApplications, saveApplications } from '@/lib/store';
import type { SubmissionStatus } from '@/lib/types';

export const runtime = 'nodejs';

const VALID_STATUS: SubmissionStatus[] = ['new', 'reviewed', 'shortlisted', 'contacted', 'closed'];

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ applications: await getApplications() });
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as { id?: string; status?: SubmissionStatus };
  if (!body.id || !body.status || !VALID_STATUS.includes(body.status)) {
    return NextResponse.json({ error: 'Invalid status update.' }, { status: 400 });
  }
  const list = await getApplications();
  const idx = list.findIndex((a) => a.id === body.id);
  if (idx === -1) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  list[idx].status = body.status;
  await saveApplications(list);
  return NextResponse.json({ application: list[idx] });
}
