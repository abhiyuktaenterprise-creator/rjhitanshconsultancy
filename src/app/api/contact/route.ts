import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  checkAntiSpam,
  checkRateLimit,
  createReferenceId,
  isValidEmail,
  sanitizeText,
  verifyTurnstile,
} from '@/lib/security';
import { getMessages, saveMessages, withStoreLock } from '@/lib/store';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  if (!checkRateLimit(req, 'contact')) {
    return NextResponse.json(
      { error: 'Too many submissions. Please try again in a few minutes.' },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }

  const spamErr = checkAntiSpam({ honeypot: body.websiteUrl, formTs: body.formTs });
  if (spamErr) return NextResponse.json({ error: spamErr }, { status: 403 });

  if (!(await verifyTurnstile(body.turnstileToken))) {
    return NextResponse.json({ error: 'Verification check failed.' }, { status: 403 });
  }

  const fullName = sanitizeText(body.fullName, 150);
  const email = sanitizeText(body.email, 190).toLowerCase();
  const phone = sanitizeText(body.phone, 40);
  const subject = sanitizeText(body.subject, 190) || 'General Enquiry';
  const message = sanitizeText(body.message, 3000);
  const consent = body.privacyConsent === true;

  if (!fullName || !isValidEmail(email) || !message) {
    return NextResponse.json(
      { error: 'Please provide your name, a valid email address, and your message.' },
      { status: 400 }
    );
  }
  if (!consent) {
    return NextResponse.json(
      { error: 'Please accept the Privacy Policy consent to send your message.' },
      { status: 400 }
    );
  }

  const id = crypto.randomUUID();
  const referenceId = createReferenceId('MSG', id);
  await withStoreLock('messages.json', async () => {
    const list = await getMessages();
    await saveMessages([
      {
        id,
        fullName,
        email,
        phone,
        subject,
        message,
        privacyConsent: true,
        status: 'new',
        createdAt: new Date().toISOString(),
      },
      ...list,
    ]);
  });

  return NextResponse.json({
    ok: true,
    referenceId,
    message: `Thank you for getting in touch. We have received your message. Reference ID: ${referenceId}.`,
  });
}
