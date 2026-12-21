import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { sanitizeText } from '@/lib/security';
import { getIndustries, saveIndustries } from '@/lib/store';

export const runtime = 'nodejs';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ industries: await getIndustries() });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as {
    name?: string;
    summary?: string;
    status?: 'draft' | 'published';
  };
  const name = sanitizeText(body.name, 120);
  if (!name) return NextResponse.json({ error: 'Industry name is required.' }, { status: 400 });
  const list = await getIndustries();
  const item = {
    id: crypto.randomUUID(),
    name,
    summary: sanitizeText(body.summary, 300),
    status: body.status === 'published' ? ('published' as const) : ('draft' as const),
    order: list.length + 1,
  };
  await saveIndustries([...list, item]);
  return NextResponse.json({ industry: item }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as {
    id?: string;
    name?: string;
    summary?: string;
    status?: 'draft' | 'published';
  };
  const list = await getIndustries();
  const idx = list.findIndex((i) => i.id === body.id);
  if (idx === -1) return NextResponse.json({ error: 'Industry not found.' }, { status: 404 });
  if (body.name !== undefined) list[idx].name = sanitizeText(body.name, 120) || list[idx].name;
  if (body.summary !== undefined) list[idx].summary = sanitizeText(body.summary, 300);
  if (body.status === 'draft' || body.status === 'published') list[idx].status = body.status;
  await saveIndustries(list);
  return NextResponse.json({ industry: list[idx] });
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const id = req.nextUrl.searchParams.get('id') || '';
  const list = await getIndustries();
  await saveIndustries(list.filter((i) => i.id !== id));
  return NextResponse.json({ ok: true });
}
