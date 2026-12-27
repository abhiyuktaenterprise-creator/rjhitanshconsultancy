import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { csvCell } from '@/lib/security';
import { getApplications, getEnquiries, getMessages } from '@/lib/store';

export const runtime = 'nodejs';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ entity: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { entity } = await context.params;
  let lines: string[] = [];

  if (entity === 'applications') {
    const rows = await getApplications();
    lines = [
      [
        'ID',
        'Type',
        'Job Title',
        'Name',
        'Email',
        'Phone',
        'Location',
        'Experience',
        'Preferred Role',
        'Cover Note',
        'Resume',
        'Status',
        'Interview Date',
        'Interview Time',
        'Interview Mode',
        'Interview Venue / Link',
        'Admin Notes',
        'Created At',
      ].map(csvCell).join(','),
      ...rows.map((r) =>
        [
          r.id,
          r.applicationType,
          r.jobTitle,
          r.fullName,
          r.email,
          r.phone,
          r.currentLocation,
          r.totalExperience,
          r.preferredRole,
          r.coverNote,
          r.resumeOriginalName,
          r.status,
          r.interviewDate || '',
          r.interviewTime || '',
          r.interviewMode || '',
          r.interviewLocation || '',
          r.adminNotes || '',
          r.createdAt,
        ].map(csvCell).join(',')
      ),
    ];
  } else if (entity === 'enquiries') {
    const rows = await getEnquiries();
    lines = [
      ['ID', 'Company', 'Contact Person', 'Business Email', 'Phone', 'Service Type', 'Location', 'Requirement', 'Vacancies', 'Message', 'Status', 'Created At'].map(csvCell).join(','),
      ...rows.map((r) => [r.id, r.companyName, r.contactPerson, r.businessEmail, r.phone, r.serviceType || '', r.location || '', r.hiringRequirement, r.vacancies, r.message, r.status, r.createdAt].map(csvCell).join(',')),
    ];
  } else if (entity === 'messages') {
    const rows = await getMessages();
    lines = [
      ['ID', 'Name', 'Email', 'Phone', 'Subject', 'Message', 'Status', 'Created At'].map(csvCell).join(','),
      ...rows.map((r) => [r.id, r.fullName, r.email, r.phone, r.subject, r.message, r.status, r.createdAt].map(csvCell).join(',')),
    ];
  } else {
    return NextResponse.json({ error: 'Unsupported export entity.' }, { status: 400 });
  }

  return new NextResponse(lines.join('\r\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="rjh-${entity}-${new Date().toISOString().slice(0, 10)}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
