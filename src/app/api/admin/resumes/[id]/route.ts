import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { readResumeFile } from '@/lib/resume-vault';
import { getApplications } from '@/lib/store';

export const runtime = 'nodejs';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await context.params;
  const apps = await getApplications();
  const record = apps.find((a) => a.id === id);
  if (!record) {
    return NextResponse.json({ error: 'Application not found.' }, { status: 404 });
  }

  try {
    const fileBuf = await readResumeFile(record.resumeStoredName);
    const safeDownloadName = record.resumeOriginalName.replace(/[^a-zA-Z0-9._-]/g, '_');
    return new NextResponse(new Uint8Array(fileBuf), {
      status: 200,
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${safeDownloadName}"`,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Resume file unavailable.' }, { status: 404 });
  }
}
