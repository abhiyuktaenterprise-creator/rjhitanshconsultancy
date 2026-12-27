import { NextRequest, NextResponse } from 'next/server';
import { requireAdminMutation, isAdminAuthenticated } from '@/lib/auth';
import { getMessages, saveMessages, withStoreLock } from '@/lib/store';
import type { SubmissionStatus } from '@/lib/types';

export const runtime = 'nodejs';

const VALID_STATUS: SubmissionStatus[] = ['new', 'reviewed', 'shortlisted', 'contacted', 'closed'];

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ messages: await getMessages() });
}

export async function PATCH(req: NextRequest) {
  const denied = await requireAdminMutation(req);
  if (denied) return denied;
  const body = (await req.json().catch(() => ({}))) as { id?: string; status?: SubmissionStatus };
  if (!body.id || !body.status || !VALID_STATUS.includes(body.status)) {
    return NextResponse.json({ error: 'Invalid status update.' }, { status: 400 });
  }
  const updated = await withStoreLock('messages.json', async () => {
    const list = await getMessages();
    const idx = list.findIndex((m) => m.id === body.id);
    if (idx === -1) return null;
    list[idx].status = body.status!;
    await saveMessages(list);
    return list[idx];
  });
  if (!updated) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  return NextResponse.json({ message: updated });
}

export async function DELETE(req: NextRequest) {
  const denied = await requireAdminMutation(req);
  if (denied) return denied;
  const id = req.nextUrl.searchParams.get('id') || '';
  const deleted = await withStoreLock('messages.json', async () => {
    const list = await getMessages();
    const next = list.filter((m) => m.id !== id);
    if (next.length === list.length) return false;
    await saveMessages(next);
    return true;
  });
  if (!deleted) return NextResponse.json({ error: 'Message not found.' }, { status: 404 });
  return NextResponse.json({ ok: true });
}
