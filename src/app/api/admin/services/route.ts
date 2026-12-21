import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { sanitizeText } from '@/lib/security';
import { getServices, saveServices } from '@/lib/store';

export const runtime = 'nodejs';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ services: await getServices() });
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as {
    id?: string;
    title?: string;
    summary?: string;
    status?: 'draft' | 'published';
  };
  const items = await getServices();
  const idx = items.findIndex((s) => s.id === body.id);
  if (idx === -1) return NextResponse.json({ error: 'Service not found.' }, { status: 404 });
  if (body.title !== undefined) items[idx].title = sanitizeText(body.title, 120) || items[idx].title;
  if (body.summary !== undefined) items[idx].summary = sanitizeText(body.summary, 400);
  if (body.status === 'draft' || body.status === 'published') items[idx].status = body.status;
  await saveServices(items);
  return NextResponse.json({ service: items[idx] });
}
