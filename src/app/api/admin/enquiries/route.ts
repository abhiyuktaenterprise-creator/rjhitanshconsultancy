import { NextRequest, NextResponse } from 'next/server';
import { requireAdminMutation, isAdminAuthenticated } from '@/lib/auth';
import { getEnquiries, saveEnquiries, withStoreLock } from '@/lib/store';
import type { SubmissionStatus } from '@/lib/types';

export const runtime = 'nodejs';

const VALID_STATUS: SubmissionStatus[] = ['new', 'reviewed', 'shortlisted', 'contacted', 'closed'];

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ enquiries: await getEnquiries() });
}

export async function PATCH(req: NextRequest) {
  const denied = await requireAdminMutation(req);
  if (denied) return denied;
  const body = (await req.json().catch(() => ({}))) as { id?: string; status?: SubmissionStatus };
  if (!body.id || !body.status || !VALID_STATUS.includes(body.status)) {
    return NextResponse.json({ error: 'Invalid status update.' }, { status: 400 });
  }
  const updated = await withStoreLock('enquiries.json', async () => {
    const list = await getEnquiries();
    const idx = list.findIndex((e) => e.id === body.id);
    if (idx === -1) return null;
    list[idx].status = body.status!;
    await saveEnquiries(list);
    return list[idx];
  });
  if (!updated) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  return NextResponse.json({ enquiry: updated });
}

export async function DELETE(req: NextRequest) {
  const denied = await requireAdminMutation(req);
  if (denied) return denied;
  const id = req.nextUrl.searchParams.get('id') || '';
  const deleted = await withStoreLock('enquiries.json', async () => {
    const list = await getEnquiries();
    const next = list.filter((e) => e.id !== id);
    if (next.length === list.length) return false;
    await saveEnquiries(next);
    return true;
  });
  if (!deleted) return NextResponse.json({ error: 'Enquiry not found.' }, { status: 404 });
  return NextResponse.json({ ok: true });
}
