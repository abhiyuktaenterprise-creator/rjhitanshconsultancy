import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { isValidEmail, isValidSafeHttpsUrl, sanitizeText } from '@/lib/security';
import { getSettings, saveSettings } from '@/lib/store';

export const runtime = 'nodejs';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ settings: await getSettings() });
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const contactEmail = body.contactEmail !== undefined ? sanitizeText(body.contactEmail, 190) : undefined;
  if (contactEmail && !isValidEmail(contactEmail)) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
  }
  const mapsEmbedUrl = body.mapsEmbedUrl !== undefined ? sanitizeText(body.mapsEmbedUrl, 600) : undefined;
  if (mapsEmbedUrl && !isValidSafeHttpsUrl(mapsEmbedUrl)) {
    return NextResponse.json({ error: 'Google Maps embed URL must use HTTPS.' }, { status: 400 });
  }
  const linkedinUrl = body.linkedinUrl !== undefined ? sanitizeText(body.linkedinUrl, 300) : undefined;
  if (linkedinUrl && !isValidSafeHttpsUrl(linkedinUrl)) {
    return NextResponse.json({ error: 'LinkedIn URL must use HTTPS.' }, { status: 400 });
  }

  const next = await saveSettings({
    ...(body.companyName !== undefined ? { companyName: sanitizeText(body.companyName, 190) } : {}),
    ...(body.cin !== undefined ? { cin: sanitizeText(body.cin, 60) } : {}),
    ...(body.address !== undefined ? { address: sanitizeText(body.address, 400) } : {}),
    ...(contactEmail !== undefined ? { contactEmail } : {}),
    ...(body.contactPhone !== undefined ? { contactPhone: sanitizeText(body.contactPhone, 40) } : {}),
    ...(linkedinUrl !== undefined ? { linkedinUrl } : {}),
    ...(mapsEmbedUrl !== undefined ? { mapsEmbedUrl } : {}),
    ...(body.addressVerified !== undefined ? { addressVerified: Boolean(body.addressVerified) } : {}),
    ...(body.hrVerticalApproved !== undefined ? { hrVerticalApproved: Boolean(body.hrVerticalApproved) } : {}),
    ...(body.showIndustries !== undefined ? { showIndustries: Boolean(body.showIndustries) } : {}),
    ...(body.showLeadership !== undefined ? { showLeadership: Boolean(body.showLeadership) } : {}),
    ...(body.grievanceOfficer !== undefined ? { grievanceOfficer: sanitizeText(body.grievanceOfficer, 150) } : {}),
    ...(body.retentionDays !== undefined ? { retentionDays: Math.min(1825, Math.max(30, Number(body.retentionDays) || 365)) } : {}),
  });

  return NextResponse.json({ settings: next });
}
