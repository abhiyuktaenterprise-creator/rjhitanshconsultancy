import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { storeResumeFile } from '@/lib/resume-vault';
import {
  checkAntiSpam,
  checkRateLimit,
  createReferenceId,
  isValidEmail,
  isValidPhone,
  sanitizeText,
  verifyTurnstile,
} from '@/lib/security';
import { getApplications, getJobs, saveApplications, withStoreLock } from '@/lib/store';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  if (!checkRateLimit(req, 'application')) {
    return NextResponse.json(
      { error: 'Too many submissions from your connection. Please try again later.' },
      { status: 429 }
    );
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid form submission.' }, { status: 400 });
  }

  const spamErr = checkAntiSpam({
    honeypot: form.get('websiteUrl'),
    formTs: form.get('formTs'),
  });
  if (spamErr) {
    return NextResponse.json({ error: spamErr }, { status: 403 });
  }

  const tsOk = await verifyTurnstile(form.get('cf-turnstile-response'));
  if (!tsOk) {
    return NextResponse.json(
      { error: 'Verification check failed. Please try again.' },
      { status: 403 }
    );
  }

  const jobId = sanitizeText(form.get('jobId'), 80);
  const fullName = sanitizeText(form.get('fullName'), 150);
  const email = sanitizeText(form.get('email'), 190).toLowerCase();
  const phone = sanitizeText(form.get('phone'), 40);
  const currentLocation = sanitizeText(form.get('currentLocation'), 150);
  const totalExperience = sanitizeText(form.get('totalExperience'), 80);
  const preferredRole = sanitizeText(form.get('preferredRole'), 180);
  const coverNote = sanitizeText(form.get('coverNote'), 2000);
  const consent = form.get('privacyConsent') === 'true' || form.get('privacyConsent') === 'on';

  if (!fullName || !isValidEmail(email) || !isValidPhone(phone) || !currentLocation || !totalExperience || !preferredRole) {
    return NextResponse.json(
      { error: 'Please complete all required fields with valid details.' },
      { status: 400 }
    );
  }
  if (!consent) {
    return NextResponse.json(
      { error: 'Please accept the Privacy Policy consent before submitting.' },
      { status: 400 }
    );
  }

  const file = form.get('resume');
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: 'Please attach your resume (PDF, DOC, or DOCX).' },
      { status: 400 }
    );
  }

  let stored;
  try {
    stored = await storeResumeFile(file);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unable to store resume.' },
      { status: 400 }
    );
  }

  const jobs = await getJobs();
  const matchedJob = jobId ? jobs.find((j) => j.id === jobId && j.status === 'published') : undefined;
  const id = crypto.randomUUID();
  const referenceId = createReferenceId('CV', id);

  await withStoreLock('applications.json', async () => {
    const list = await getApplications();
    const record = {
      id,
      jobId: matchedJob ? matchedJob.id : null,
      jobTitle: matchedJob ? matchedJob.title : 'General Resume Submission',
      applicationType: matchedJob ? ('job' as const) : ('general' as const),
      fullName,
      email,
      phone,
      currentLocation,
      totalExperience,
      preferredRole,
      coverNote,
      resumeOriginalName: stored.originalName,
      resumeStoredName: stored.storedName,
      resumeMime: stored.mime,
      resumeSize: stored.size,
      privacyConsent: true,
      status: 'new' as const,
      createdAt: new Date().toISOString(),
    };
    await saveApplications([record, ...list]);
  });

  return NextResponse.json({
    ok: true,
    referenceId,
    message: `Thank you. Your profile and resume have been received securely. Reference ID: ${referenceId}.`,
  });
}
