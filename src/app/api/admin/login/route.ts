import { NextRequest, NextResponse } from 'next/server';
import {
  createSessionToken,
  getAdminPassword,
  SESSION_COOKIE,
  verifyPassword,
} from '@/lib/auth';
import { checkRateLimit, isSameOriginRequest } from '@/lib/security';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request denied.' }, { status: 403 });
  }
  if (!checkRateLimit(req, 'admin-login')) {
    return NextResponse.json({ error: 'Too many login attempts. Please wait.' }, { status: 429 });
  }
  if (!getAdminPassword()) {
    return NextResponse.json(
      { error: 'ADMIN_PASSWORD is not configured in environment variables.' },
      { status: 503 }
    );
  }
  const body = (await req.json().catch(() => ({}))) as { password?: string };
  if (!body.password || !verifyPassword(body.password)) {
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 });
  }
  const isHttps =
    req.nextUrl.protocol === 'https:' ||
    req.headers.get('x-forwarded-proto') === 'https';
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production' && isHttps,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 8,
  });
  return res;
}
