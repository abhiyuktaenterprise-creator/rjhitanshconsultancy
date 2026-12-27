import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  checkAntiSpam,
  checkRateLimit,
  createReferenceId,
  isValidEmail,
  isValidPhone,
  sanitizeText,
  verifyTurnstile,
} from '@/lib/security';
import { getEnquiries, saveEnquiries, withStoreLock } from '@/lib/store';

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
  const serviceType = sanitizeText(body.serviceType, 80) || 'Manpower Recruitment';
  const location = sanitizeText(body.location, 120) || 'Pan India';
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

  const id = crypto.randomUUID();
  const referenceId = createReferenceId('EMP', id);
  await withStoreLock('enquiries.json', async () => {
    const list = await getEnquiries();
    await saveEnquiries([
      {
        id,
        companyName,
        contactPerson,
        businessEmail,
        phone,
        serviceType,
        location,
        hiringRequirement,
        vacancies,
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
    message: `Thank you for sharing your hiring requirement. Reference ID: ${referenceId}. Our team will respond promptly.`,
  });
}
