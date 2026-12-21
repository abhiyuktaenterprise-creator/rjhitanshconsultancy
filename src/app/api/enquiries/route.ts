import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  checkAntiSpam,
  checkRateLimit,
  isValidEmail,
  isValidPhone,
  sanitizeText,
  verifyTurnstile,
} from '@/lib/security';
import { getEnquiries, saveEnquiries } from '@/lib/store';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  if (!checkRateLimit(req, 'enquiry')) {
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

  const companyName = sanitizeText(body.companyName, 190);
  const contactPerson = sanitizeText(body.contactPerson, 150);
  const businessEmail = sanitizeText(body.businessEmail, 190).toLowerCase();
  const phone = sanitizeText(body.phone, 40);
  const hiringRequirement = sanitizeText(body.hiringRequirement, 220);
  const vacancies = sanitizeText(body.vacancies, 40);
  const message = sanitizeText(body.message, 3000);
  const consent = body.privacyConsent === true;

  if (!companyName || !contactPerson || !isValidEmail(businessEmail) || !isValidPhone(phone) || !hiringRequirement || !message) {
    return NextResponse.json(
      { error: 'Please complete all required employer enquiry fields.' },
      { status: 400 }
    );
  }
  if (!consent) {
    return NextResponse.json(
      { error: 'Please accept the Privacy Policy consent before submitting.' },
      { status: 400 }
    );
  }

  const list = await getEnquiries();
  await saveEnquiries([
    {
      id: crypto.randomUUID(),
      companyName,
      contactPerson,
      businessEmail,
      phone,
      hiringRequirement,
      vacancies,
      message,
      privacyConsent: true,
      status: 'new',
      createdAt: new Date().toISOString(),
    },
    ...list,
  ]);

  return NextResponse.json({
    ok: true,
    message: 'Thank you for sharing your hiring requirement. Our team will review and respond promptly.',
  });
}
