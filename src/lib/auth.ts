import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { isSameOriginRequest } from './security';

export const SESSION_COOKIE = 'rjh_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

function getSecret(): string {
  const envSecret = process.env.SESSION_SECRET;
  if (envSecret && envSecret.length >= 16) return envSecret;
  // Deterministic fallback for local dev only; production MUST set SESSION_SECRET.
  return crypto
    .createHash('sha256')
    .update(`rjh-dev-secret:${process.env.ADMIN_PASSWORD || 'local-dev'}`)
    .digest('hex');
}

export function getAdminPassword(): string | null {
  return process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0
    ? process.env.ADMIN_PASSWORD
    : null;
}

export function verifyPassword(candidate: string): boolean {
  const configured = getAdminPassword();
  if (!configured) return false;
  const a = Buffer.from(crypto.createHash('sha256').update(candidate).digest());
  const b = Buffer.from(crypto.createHash('sha256').update(configured).digest());
  return crypto.timingSafeEqual(a, b);
}

function sign(payload: string): string {
  return crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
}

export function createSessionToken(): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const nonce = crypto.randomBytes(12).toString('base64url');
  const payload = `${exp}.${nonce}`;
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [expStr, nonce, sig] = parts;
  const payload = `${expStr}.${nonce}`;
  const expected = sign(payload);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;
  const exp = Number(expStr);
  return Number.isFinite(exp) && exp > Math.floor(Date.now() / 1000);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const jar = await cookies();
  return verifySessionToken(jar.get(SESSION_COOKIE)?.value);
}

export async function requireAdminMutation(req: NextRequest): Promise<NextResponse | null> {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request denied.' }, { status: 403 });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return null;
}
