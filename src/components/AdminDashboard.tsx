'use client';

import { useRouter } from 'next/navigation';
import { Fragment, useCallback, useEffect, useState } from 'react';
import type {
  ApplicationRecord,
  ApplicationStatus,
  ContactMessage,
  EmployerEnquiry,
  IndustryItem,
  InterviewMode,
  JobPosting,
  ServiceItem,
  SiteSettings,
  SubmissionStatus,
} from '@/lib/types';

type Tab =
  | 'jobs'
  | 'applications'
  | 'interviews'
  | 'enquiries'
  | 'messages'
  | 'services'
  | 'industries'
  | 'settings';
const STATUSES: SubmissionStatus[] = ['new', 'reviewed', 'shortlisted', 'contacted', 'closed'];
const APP_STATUSES: ApplicationStatus[] = [
  'new',
  'reviewed',
  'shortlisted',
  'interview_scheduled',
  'interviewed',
  'selected',
  'contacted',
  'rejected',
  'closed',
];
const APP_STATUS_LABELS: Record<ApplicationStatus, string> = {
  new: 'New',
  reviewed: 'Reviewed',
  shortlisted: 'Shortlisted',
  interview_scheduled: 'Interview Scheduled',
  interviewed: 'Interviewed',
  selected: 'Selected',
  contacted: 'Contacted',
  rejected: 'Rejected',
  closed: 'Closed',
};
const INTERVIEW_MODES: InterviewMode[] = ['In-Person', 'Video', 'Phone'];

function formatFileSize(bytes: number): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const EMPTY_JOB = {
  id: '',
  title: '',
  organisation: '',
  location: 'India',
  city: '',
  region: '',
  category: 'Human Resources',
  employmentType: 'Full-Time' as JobPosting['employmentType'],
  experience: '',
  salaryRange: '',
  vacancies: '1',
  validThrough: '',
  summary: '',
  description: '',
  responsibilities: '',
  skills: '',
  qualifications: '',
  status: 'draft' as JobPosting['status'],
  emitJobSchema: false,
};

export default function AdminDashboard({
  initialAuthed,
  envConfigured,
}: {
  initialAuthed: boolean;
  envConfigured: boolean;
}) {
  const router = useRouter();
  const [authed, setAuthed] = useState(initialAuthed);
  const [password, setPassword] = useState('');
  const [loginErr, setLoginErr] = useState('');
  const [logoutMsg, setLogoutMsg] = useState('');
  const [loggingOut, setLoggingOut] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [tab, setTab] = useState<Tab>('jobs');

  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [enquiries, setEnquiries] = useState<EmployerEnquiry[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [industries, setIndustries] = useState<IndustryItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  const [jobForm, setJobForm] = useState(EMPTY_JOB);
  const [newInd, setNewInd] = useState({ name: '', summary: '' });
  const [appQuery, setAppQuery] = useState('');
  const [appStatusFilter, setAppStatusFilter] = useState<'all' | ApplicationStatus>('all');
  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [appDraft, setAppDraft] = useState<{
    status: ApplicationStatus;
    interviewDate: string;
    interviewTime: string;
    interviewMode: InterviewMode | '';
    interviewLocation: string;
    adminNotes: string;
  }>({
    status: 'new',
    interviewDate: '',
    interviewTime: '',
    interviewMode: '',
    interviewLocation: '',
    adminNotes: '',
  });

  const loadAll = useCallback(async () => {
    const endpoints = [
      '/api/admin/jobs',
      '/api/admin/applications',
      '/api/admin/enquiries',
      '/api/admin/messages',
      '/api/admin/services',
      '/api/admin/industries',
      '/api/admin/settings',
    ] as const;
    const responses = await Promise.all(endpoints.map((url) => fetch(url)));
    if (responses.some((r) => r.status === 401)) {
      setAuthed(false);
      setLoginErr('Your session expired. Please sign in again.');
      return;
    }
    if (responses.some((r) => !r.ok)) {
      setNotice({ ok: false, text: 'Some admin records failed to load. Please retry.' });
      return;
    }
    const [j, a, e, m, sv, ind, st] = await Promise.all(responses.map((r) => r.json()));
    setJobs(j.jobs ?? []);
    setApplications(a.applications ?? []);
    setEnquiries(e.enquiries ?? []);
    setMessages(m.messages ?? []);
    setServices(sv.services ?? []);
    setIndustries(ind.industries ?? []);
    setSettings(st.settings ?? null);
  }, []);

  useEffect(() => {
    if (authed) {
      loadAll().catch(() => setNotice({ ok: false, text: 'Could not load admin data.' }));
    }
  }, [authed, loadAll]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginErr('');
    setLogoutMsg('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok) {
      setLoginErr(data.error || 'Login failed.');
      return;
    }
    setPassword('');
    setAuthed(true);
    window.dispatchEvent(new CustomEvent('rjh:auth-changed'));
    router.refresh();
  }

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    setNotice(null);
    try {
      const res = await fetch('/api/admin/logout', { method: 'POST', cache: 'no-store' });
      if (!res.ok) {
        setNotice({ ok: false, text: 'Could not log out. Please try again.' });
        return;
      }
      setJobs([]);
      setApplications([]);
      setEnquiries([]);
      setMessages([]);
      setServices([]);
      setIndustries([]);
      setSettings(null);
      setJobForm(EMPTY_JOB);
      setEditingAppId(null);
      setAppQuery('');
      setAppStatusFilter('all');
      setTab('jobs');
      setPassword('');
      setLoginErr('');
      setLogoutMsg('You have been logged out successfully.');
      setAuthed(false);
      window.dispatchEvent(new CustomEvent('rjh:auth-changed'));
      // Hard navigate to homepage so no cached admin dashboard state remains.
      window.location.replace('/');
    } catch {
      setNotice({ ok: false, text: 'Network error while logging out. Please try again.' });
    } finally {
      setLoggingOut(false);
    }
  }

  async function saveJob(e: React.FormEvent) {
    e.preventDefault();
    const isEdit = Boolean(jobForm.id);
    const res = await fetch('/api/admin/jobs', {
      method: isEdit ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jobForm),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setNotice({ ok: false, text: data.error || 'Could not save job.' });
      return;
    }
    setNotice({ ok: true, text: isEdit ? 'Job updated.' : 'Job created.' });
    setJobForm(EMPTY_JOB);
    await loadAll();
  }

  async function deleteJob(id: string) {
    if (!window.confirm('Delete this job permanently?')) return;
    await fetch(`/api/admin/jobs?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    setNotice({ ok: true, text: 'Job deleted.' });
    await loadAll();
  }

  async function updateRecordStatus(
    entity: 'enquiries' | 'messages',
    id: string,
    status: SubmissionStatus
  ) {
    await fetch(`/api/admin/${entity}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    await loadAll();
  }

  async function updateApplication(id: string, patch: Record<string, unknown>, okMessage = 'Candidate record updated.') {
    const res = await fetch('/api/admin/applications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...patch }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setNotice({ ok: false, text: data.error || 'Could not update candidate record.' });
      return;
    }
    setNotice({ ok: true, text: okMessage });
    setEditingAppId(null);
    await loadAll();
  }

  async function deleteApplication(id: string) {
    if (!window.confirm('Delete this candidate application and stored CV permanently?')) return;
    const res = await fetch(`/api/admin/applications?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      setNotice({ ok: false, text: 'Could not delete application.' });
      return;
    }
    if (editingAppId === id) setEditingAppId(null);
    setNotice({ ok: true, text: 'Candidate application and resume deleted.' });
    await loadAll();
  }

  function openApplicationEditor(app: ApplicationRecord) {
    if (editingAppId === app.id) {
      setEditingAppId(null);
      return;
    }
    setEditingAppId(app.id);
    setAppDraft({
      status: app.status,
      interviewDate: app.interviewDate || '',
      interviewTime: app.interviewTime || '',
      interviewMode: app.interviewMode || '',
      interviewLocation: app.interviewLocation || '',
      adminNotes: app.adminNotes || '',
    });
  }

  async function toggleService(svc: ServiceItem) {
    await fetch('/api/admin/services', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: svc.id,
        status: svc.status === 'published' ? 'draft' : 'published',
      }),
    });
    await loadAll();
  }

  async function addIndustry(e: React.FormEvent) {
    e.preventDefault();
    if (!newInd.name.trim()) return;
    await fetch('/api/admin/industries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newInd, status: 'draft' }),
    });
    setNewInd({ name: '', summary: '' });
    await loadAll();
  }

  async function saveSiteSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    const res = await fetch('/api/admin/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setNotice({ ok: false, text: data.error || 'Could not update settings.' });
      return;
    }
    setNotice({ ok: true, text: 'Settings and approval gates saved.' });
  }

  if (!authed) {
    return (
      <div className="container container--narrow">
        <div className="card">
          <h2>Administrator Sign In</h2>
          {!envConfigured && (
            <div className="draft-banner">
              Set <code>ADMIN_PASSWORD</code> and <code>SESSION_SECRET</code> in <code>.env.local</code>{' '}
              before signing in. See <code>.env.example</code>.
            </div>
          )}
          {logoutMsg && <div className="rjh-alert rjh-alert--success">{logoutMsg}</div>}
          {loginErr && <div className="rjh-alert rjh-alert--error">{loginErr}</div>}
          <form onSubmit={handleLogin} className="form-grid">
            <div className="form-field">
              <label htmlFor="admin-pass">Admin Password</label>
              <input
                id="admin-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
            <div>
              <button type="submit" className="btn btn--primary" disabled={!envConfigured}>
                Sign In
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const filteredApplications = applications.filter((a) => {
    if (appStatusFilter !== 'all' && a.status !== appStatusFilter) return false;
    const q = appQuery.trim().toLowerCase();
    if (!q) return true;
    return [
      a.fullName,
      a.email,
      a.phone,
      a.jobTitle,
      a.preferredRole,
      a.currentLocation,
      a.totalExperience,
      a.coverNote,
      a.adminNotes || '',
    ]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  const interviewRecords = applications
    .filter(
      (a) =>
        Boolean(a.interviewDate) ||
        a.status === 'interview_scheduled' ||
        a.status === 'interviewed' ||
        a.status === 'selected'
    )
    .sort((a, b) => {
      const ka = `${a.interviewDate || '9999-99-99'} ${a.interviewTime || '99:99'}`;
      const kb = `${b.interviewDate || '9999-99-99'} ${b.interviewTime || '99:99'}`;
      return ka.localeCompare(kb);
    });

  const scheduledInterviewCount = applications.filter(
    (a) => a.status === 'interview_scheduled' || Boolean(a.interviewDate)
  ).length;

  function renderApplicationDetailRow(a: ApplicationRecord, colSpan: number) {
    if (editingAppId !== a.id) return null;
    return (
      <tr className="admin-detail-row">
        <td colSpan={colSpan}>
          <div className="admin-detail-box">
            {a.coverNote && (
              <div>
                <strong>Candidate Cover Note:</strong>
                <p style={{ margin: '4px 0 0', color: 'var(--color-text-muted)' }}>{a.coverNote}</p>
              </div>
            )}
            <div className="form-grid form-grid--2">
              <div className="form-field">
                <label>Candidate Status</label>
                <select
                  value={appDraft.status}
                  onChange={(e) =>
                    setAppDraft({ ...appDraft, status: e.target.value as ApplicationStatus })
                  }
                >
                  {APP_STATUSES.map((s) => (
                    <option key={s} value={s}>{APP_STATUS_LABELS[s]}</option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label>Interview Mode</label>
                <select
                  value={appDraft.interviewMode}
                  onChange={(e) =>
                    setAppDraft({
                      ...appDraft,
                      interviewMode: e.target.value as InterviewMode | '',
                    })
                  }
                >
                  <option value="">Not Scheduled</option>
                  {INTERVIEW_MODES.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-grid form-grid--2">
              <div className="form-field">
                <label>Interview Date</label>
                <input
                  type="text"
                  placeholder="YYYY-MM-DD"
                  value={appDraft.interviewDate}
                  onChange={(e) => setAppDraft({ ...appDraft, interviewDate: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label>Interview Time</label>
                <input
                  type="text"
                  placeholder="HH:MM (24-hr, e.g., 14:30)"
                  value={appDraft.interviewTime}
                  onChange={(e) => setAppDraft({ ...appDraft, interviewTime: e.target.value })}
                />
              </div>
            </div>
            <div className="form-field">
              <label>Interview Venue / Meeting Link</label>
              <input
                type="text"
                placeholder="Office address or Google Meet / Zoom link"
                value={appDraft.interviewLocation}
                onChange={(e) => setAppDraft({ ...appDraft, interviewLocation: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Internal Recruiter / Interview Notes</label>
              <textarea
                rows={3}
                placeholder="Screening feedback, salary expectations, notice period, follow-up notes..."
                value={appDraft.adminNotes}
                onChange={(e) => setAppDraft({ ...appDraft, adminNotes: e.target.value })}
              />
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => updateApplication(a.id, appDraft, 'Interview & candidate notes saved.')}
              >
                Save Update
              </button>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => setEditingAppId(null)}
              >
                Close
              </button>
            </div>
          </div>
        </td>
      </tr>
    );
  }

  return (
    <div>
      <div className="admin-stat-row">
        <div className="admin-stat"><strong>{jobs.filter((j) => j.status === 'published').length}</strong><span>Published Jobs</span></div>
        <div className="admin-stat"><strong>{applications.length}</strong><span>Candidates &amp; CVs</span></div>
        <div className="admin-stat"><strong>{scheduledInterviewCount}</strong><span>Interviews</span></div>
        <div className="admin-stat"><strong>{enquiries.length}</strong><span>Employer Enquiries</span></div>
        <div className="admin-stat"><strong>{messages.length}</strong><span>Contact Messages</span></div>
      </div>

      {notice && (
        <div className={`rjh-alert ${notice.ok ? 'rjh-alert--success' : 'rjh-alert--error'}`}>
          {notice.text}
        </div>
      )}

      <div className="admin-tabs">
        {(
          [
            ['jobs', 'Jobs'],
            ['applications', 'Candidates & CVs'],
            ['interviews', 'Interviews'],
            ['enquiries', 'Employer Enquiries'],
            ['messages', 'Messages'],
            ['services', 'Services'],
            ['industries', 'Industries'],
            ['settings', 'Settings & Approvals'],
          ] as [Tab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={`admin-tab${tab === key ? ' is-active' : ''}`}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          className="admin-tab"
          style={{ marginLeft: 'auto' }}
          onClick={handleLogout}
          disabled={loggingOut}
        >
          {loggingOut ? 'Logging out...' : 'Logout'}
        </button>
      </div>

      {/* JOBS TAB */}
      {tab === 'jobs' && (
        <div className="form-grid" style={{ gap: 28 }}>
          <div className="card">
            <h3>{jobForm.id ? 'Edit Job' : 'Add New Job'}</h3>
            <form onSubmit={saveJob} className="form-grid">
              <div className="form-grid form-grid--2">
                <div className="form-field"><label>Job Title *</label><input type="text" required value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })} /></div>
                <div className="form-field"><label>Organisation (if approved)</label><input type="text" value={jobForm.organisation} onChange={(e) => setJobForm({ ...jobForm, organisation: e.target.value })} /></div>
              </div>
              <div className="form-grid form-grid--2">
                <div className="form-field"><label>Location</label><input type="text" placeholder="e.g., Pan India / Mumbai" value={jobForm.location} onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })} /></div>
                <div className="form-field"><label>Category</label><input type="text" placeholder="e.g., Sales, IT, Operations" value={jobForm.category} onChange={(e) => setJobForm({ ...jobForm, category: e.target.value })} /></div>
              </div>
              <div className="form-grid form-grid--2">
                <div className="form-field"><label>City (Optional)</label><input type="text" placeholder="e.g., Mumbai" value={jobForm.city} onChange={(e) => setJobForm({ ...jobForm, city: e.target.value })} /></div>
                <div className="form-field"><label>State / Region (Optional)</label><input type="text" placeholder="e.g., Maharashtra" value={jobForm.region} onChange={(e) => setJobForm({ ...jobForm, region: e.target.value })} /></div>
              </div>
              <div className="form-grid form-grid--2">
                <div className="form-field"><label>Salary Range (Optional)</label><input type="text" placeholder="e.g., 4–6 LPA" value={jobForm.salaryRange} onChange={(e) => setJobForm({ ...jobForm, salaryRange: e.target.value })} /></div>
                <div className="form-field"><label>Vacancies</label><input type="text" placeholder="1" value={jobForm.vacancies} onChange={(e) => setJobForm({ ...jobForm, vacancies: e.target.value })} /></div>
              </div>
              <div className="form-grid form-grid--2">
                <div className="form-field">
                  <label>Employment Type</label>
                  <select value={jobForm.employmentType} onChange={(e) => setJobForm({ ...jobForm, employmentType: e.target.value as JobPosting['employmentType'] })}>
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
                <div className="form-field"><label>Experience</label><input type="text" placeholder="e.g., 2–5 years" value={jobForm.experience} onChange={(e) => setJobForm({ ...jobForm, experience: e.target.value })} /></div>
              </div>
              <div className="form-grid form-grid--2">
                <div className="form-field"><label>Deadline (YYYY-MM-DD)</label><input type="text" placeholder="2027-03-31" value={jobForm.validThrough} onChange={(e) => setJobForm({ ...jobForm, validThrough: e.target.value })} /></div>
                <div className="form-field">
                  <label>Status</label>
                  <select value={jobForm.status} onChange={(e) => setJobForm({ ...jobForm, status: e.target.value as JobPosting['status'] })}>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>
              <div className="form-field"><label>Short Summary</label><input type="text" value={jobForm.summary} onChange={(e) => setJobForm({ ...jobForm, summary: e.target.value })} /></div>
              <div className="form-field"><label>Full Description</label><textarea rows={4} value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })} /></div>
              <div className="form-grid form-grid--2">
                <div className="form-field"><label>Responsibilities (one per line)</label><textarea rows={3} value={jobForm.responsibilities} onChange={(e) => setJobForm({ ...jobForm, responsibilities: e.target.value })} /></div>
                <div className="form-field"><label>Required Skills (one per line)</label><textarea rows={3} value={jobForm.skills} onChange={(e) => setJobForm({ ...jobForm, skills: e.target.value })} /></div>
              </div>
              <div className="form-field"><label>Qualifications (one per line)</label><textarea rows={2} value={jobForm.qualifications} onChange={(e) => setJobForm({ ...jobForm, qualifications: e.target.value })} /></div>
              <label className="checkbox-field">
                <input type="checkbox" checked={jobForm.emitJobSchema} onChange={(e) => setJobForm({ ...jobForm, emitJobSchema: e.target.checked })} />
                <span>Emit <code>JobPosting</code> structured data (check ONLY for genuine active vacancies)</span>
              </label>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn--primary">{jobForm.id ? 'Update Job' : 'Create Job'}</button>
                {jobForm.id && <button type="button" className="btn btn--outline" onClick={() => setJobForm(EMPTY_JOB)}>Cancel Edit</button>}
              </div>
            </form>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Title</th><th>Location &amp; Type</th><th>Status</th><th>Schema</th><th>Actions</th></tr></thead>
              <tbody>
                {jobs.length === 0 ? <tr><td colSpan={5}>No jobs created yet.</td></tr> : jobs.map((j) => (
                  <tr key={j.id}>
                    <td><strong>{j.title}</strong><br /><small>/careers/{j.slug}</small></td>
                    <td>{j.location} · {j.employmentType}</td>
                    <td>{j.status}</td>
                    <td>{j.emitJobSchema ? 'Active' : 'Off'}</td>
                    <td style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button type="button" className="btn btn--outline btn--sm" onClick={() => setJobForm({ ...EMPTY_JOB, ...j, responsibilities: j.responsibilities.join('\n'), skills: j.skills.join('\n'), qualifications: j.qualifications.join('\n') })}>Edit</button>
                      <button type="button" className="btn btn--outline btn--sm" onClick={() => deleteJob(j.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CANDIDATES & CVS TAB */}
      {tab === 'applications' && (
        <div>
          <div className="admin-toolbar">
            <div className="form-field">
              <label htmlFor="adm-app-q">Search Candidates</label>
              <input
                id="adm-app-q"
                type="search"
                placeholder="Name, email, phone, role, location, or note"
                value={appQuery}
                onChange={(e) => setAppQuery(e.target.value)}
              />
            </div>
            <div className="form-field" style={{ flex: '0 1 220px' }}>
              <label htmlFor="adm-app-st">Status Filter</label>
              <select
                id="adm-app-st"
                value={appStatusFilter}
                onChange={(e) => setAppStatusFilter(e.target.value as 'all' | ApplicationStatus)}
              >
                <option value="all">All Statuses</option>
                {APP_STATUSES.map((s) => (
                  <option key={s} value={s}>{APP_STATUS_LABELS[s]}</option>
                ))}
              </select>
            </div>
            <a className="btn btn--outline btn--sm" href="/api/admin/export/applications">
              Export CSV
            </a>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Role / Type</th>
                  <th>Exp &amp; Location</th>
                  <th>Resume / CV</th>
                  <th>Interview &amp; Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.length === 0 ? (
                  <tr>
                    <td colSpan={6}>
                      {applications.length === 0
                        ? 'No candidate applications received yet.'
                        : 'No candidates match the current search/filter.'}
                    </td>
                  </tr>
                ) : (
                  filteredApplications.map((a) => {
                    const isPdf =
                      a.resumeMime === 'application/pdf' ||
                      a.resumeOriginalName.toLowerCase().endsWith('.pdf');
                    return (
                      <Fragment key={a.id}>
                        <tr>
                          <td>
                            <strong>{a.fullName}</strong>
                            <br />
                            {a.email}
                            <br />
                            {a.phone}
                            <br />
                            <small>Applied {a.createdAt.slice(0, 10)}</small>
                          </td>
                          <td>
                            {a.jobTitle}
                            <br />
                            <small>{a.preferredRole}</small>
                            {a.coverNote && (
                              <>
                                <br />
                                <small>Has cover note</small>
                              </>
                            )}
                          </td>
                          <td>
                            {a.totalExperience}
                            <br />
                            <small>{a.currentLocation}</small>
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                              {isPdf && (
                                <a
                                  className="btn btn--outline btn--sm"
                                  href={`/api/admin/resumes/${a.id}?inline=1`}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  View CV
                                </a>
                              )}
                              <a className="btn btn--primary btn--sm" href={`/api/admin/resumes/${a.id}`}>
                                Download
                              </a>
                            </div>
                            <small>
                              {a.resumeOriginalName}
                              {a.resumeSize ? ` (${formatFileSize(a.resumeSize)})` : ''}
                            </small>
                          </td>
                          <td>
                            <span className={`admin-status-pill admin-status-pill--${a.status}`}>
                              {APP_STATUS_LABELS[a.status]}
                            </span>
                            {a.interviewDate && (
                              <>
                                <br />
                                <small>
                                  {a.interviewDate}
                                  {a.interviewTime ? ` · ${a.interviewTime}` : ''}
                                  {a.interviewMode ? ` (${a.interviewMode})` : ''}
                                </small>
                              </>
                            )}
                            {a.adminNotes && (
                              <>
                                <br />
                                <small>{a.adminNotes.slice(0, 60)}{a.adminNotes.length > 60 ? '…' : ''}</small>
                              </>
                            )}
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                              <button
                                type="button"
                                className="btn btn--outline btn--sm"
                                onClick={() => openApplicationEditor(a)}
                              >
                                {editingAppId === a.id ? 'Hide' : 'Interview / Notes'}
                              </button>
                              <button
                                type="button"
                                className="btn btn--outline btn--sm"
                                onClick={() => deleteApplication(a.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                        {renderApplicationDetailRow(a, 6)}
                      </Fragment>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* INTERVIEWS TAB */}
      {tab === 'interviews' && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date &amp; Time</th>
                <th>Candidate</th>
                <th>Role</th>
                <th>Mode &amp; Venue / Link</th>
                <th>Status &amp; Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {interviewRecords.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    No interviews scheduled yet. Open any candidate in <strong>Candidates &amp; CVs</strong> and click <strong>Interview / Notes</strong> to schedule.
                  </td>
                </tr>
              ) : (
                interviewRecords.map((a) => (
                  <Fragment key={a.id}>
                    <tr>
                      <td>
                        <strong>{a.interviewDate || 'Date TBD'}</strong>
                        <br />
                        <small>{a.interviewTime || 'Time TBD'}</small>
                      </td>
                      <td>
                        <strong>{a.fullName}</strong>
                        <br />
                        {a.phone}
                        <br />
                        <small>{a.email}</small>
                      </td>
                      <td>{a.jobTitle}<br /><small>{a.preferredRole}</small></td>
                      <td>
                        {a.interviewMode || 'Mode TBD'}
                        {a.interviewLocation && (
                          <>
                            <br />
                            <small>{a.interviewLocation}</small>
                          </>
                        )}
                      </td>
                      <td>
                        <span className={`admin-status-pill admin-status-pill--${a.status}`}>
                          {APP_STATUS_LABELS[a.status]}
                        </span>
                        {a.adminNotes && (
                          <>
                            <br />
                            <small>{a.adminNotes}</small>
                          </>
                        )}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            onClick={() => openApplicationEditor(a)}
                          >
                            {editingAppId === a.id ? 'Hide' : 'Update'}
                          </button>
                          <a className="btn btn--primary btn--sm" href={`/api/admin/resumes/${a.id}`}>
                            CV
                          </a>
                        </div>
                      </td>
                    </tr>
                    {renderApplicationDetailRow(a, 6)}
                  </Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* ENQUIRIES TAB */}
      {tab === 'enquiries' && (
        <div>
          <div style={{ marginBottom: 14 }}>
            <a className="btn btn--outline btn--sm" href="/api/admin/export/enquiries">Export CSV</a>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Company &amp; Contact</th><th>Requirement</th><th>Message</th><th>Status</th></tr></thead>
              <tbody>
                {enquiries.length === 0 ? <tr><td colSpan={4}>No employer enquiries yet.</td></tr> : enquiries.map((eq) => (
                  <tr key={eq.id}>
                    <td><strong>{eq.companyName}</strong><br />{eq.contactPerson}<br />{eq.businessEmail}<br />{eq.phone}</td>
                    <td>{eq.hiringRequirement}<br /><small>{eq.vacancies ? `Vacancies: ${eq.vacancies}` : ''}</small></td>
                    <td>{eq.message}</td>
                    <td>
                      <select value={eq.status} onChange={(e) => updateRecordStatus('enquiries', eq.id, e.target.value as SubmissionStatus)}>
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MESSAGES TAB */}
      {tab === 'messages' && (
        <div>
          <div style={{ marginBottom: 14 }}>
            <a className="btn btn--outline btn--sm" href="/api/admin/export/messages">Export CSV</a>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Sender</th><th>Subject</th><th>Message</th><th>Status</th></tr></thead>
              <tbody>
                {messages.length === 0 ? <tr><td colSpan={4}>No contact messages yet.</td></tr> : messages.map((m) => (
                  <tr key={m.id}>
                    <td><strong>{m.fullName}</strong><br />{m.email}<br />{m.phone}</td>
                    <td>{m.subject}</td>
                    <td>{m.message}</td>
                    <td>
                      <select value={m.status} onChange={(e) => updateRecordStatus('messages', m.id, e.target.value as SubmissionStatus)}>
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SERVICES TAB */}
      {tab === 'services' && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Service</th><th>Vertical</th><th>Summary</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {services.map((s) => (
                <tr key={s.id}>
                  <td><strong>{s.title}</strong></td>
                  <td>{s.vertical === 'hr' ? 'HR, Recruitment & Payroll' : 'HR & Recruitment'}</td>
                  <td>{s.summary}</td>
                  <td>{s.status}</td>
                  <td>
                    <button type="button" className="btn btn--outline btn--sm" onClick={() => toggleService(s)}>
                      {s.status === 'published' ? 'Move to Draft' : 'Approve & Publish'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* INDUSTRIES TAB */}
      {tab === 'industries' && (
        <div className="form-grid" style={{ gap: 24 }}>
          <form onSubmit={addIndustry} className="card form-grid">
            <h3>Add Confirmed Industry</h3>
            <div className="form-grid form-grid--2">
              <div className="form-field"><label>Industry Name *</label><input type="text" required value={newInd.name} onChange={(e) => setNewInd({ ...newInd, name: e.target.value })} /></div>
              <div className="form-field"><label>Short Summary</label><input type="text" value={newInd.summary} onChange={(e) => setNewInd({ ...newInd, summary: e.target.value })} /></div>
            </div>
            <div><button type="submit" className="btn btn--primary btn--sm">Add as Draft</button></div>
          </form>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Name</th><th>Summary</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {industries.length === 0 ? <tr><td colSpan={4}>No industries configured.</td></tr> : industries.map((ind) => (
                  <tr key={ind.id}>
                    <td><strong>{ind.name}</strong></td>
                    <td>{ind.summary}</td>
                    <td>{ind.status}</td>
                    <td style={{ display: 'flex', gap: 8 }}>
                      <button type="button" className="btn btn--outline btn--sm" onClick={async () => { await fetch('/api/admin/industries', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: ind.id, status: ind.status === 'published' ? 'draft' : 'published' }) }); await loadAll(); }}>
                        {ind.status === 'published' ? 'Draft' : 'Publish'}
                      </button>
                      <button type="button" className="btn btn--outline btn--sm" onClick={async () => { await fetch(`/api/admin/industries?id=${ind.id}`, { method: 'DELETE' }); await loadAll(); }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SETTINGS TAB */}
      {tab === 'settings' && settings && (
        <form onSubmit={saveSiteSettings} className="card form-grid">
          <h3>Corporate Identity &amp; Display Settings</h3>
          <div className="form-grid form-grid--2">
            <div className="form-field"><label>Public Email</label><input type="email" value={settings.contactEmail} onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })} /></div>
            <div className="form-field"><label>Public Phone</label><input type="text" value={settings.contactPhone} onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })} /></div>
          </div>
          <div className="form-field"><label>Registered Office Address</label><textarea rows={2} value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })} /></div>
          <div className="form-grid form-grid--2">
            <div className="form-field"><label>LinkedIn URL (HTTPS)</label><input type="text" value={settings.linkedinUrl} onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })} /></div>
            <div className="form-field"><label>Google Maps Embed URL (HTTPS)</label><input type="text" value={settings.mapsEmbedUrl} onChange={(e) => setSettings({ ...settings, mapsEmbedUrl: e.target.value })} /></div>
          </div>
          <label className="checkbox-field"><input type="checkbox" checked={settings.addressVerified} onChange={(e) => setSettings({ ...settings, addressVerified: e.target.checked })} /><span>Office pin verified — enable Google Maps embed</span></label>
          <label className="checkbox-field"><input type="checkbox" checked={settings.hrVerticalApproved} onChange={(e) => setSettings({ ...settings, hrVerticalApproved: e.target.checked })} /><span>Approve HR &amp; Recruitment Solutions vertical for public display</span></label>
          <label className="checkbox-field"><input type="checkbox" checked={settings.showIndustries} onChange={(e) => setSettings({ ...settings, showIndustries: e.target.checked })} /><span>Display published Industries grid publicly</span></label>
          <label className="checkbox-field"><input type="checkbox" checked={settings.showLeadership} onChange={(e) => setSettings({ ...settings, showLeadership: e.target.checked })} /><span>Display verified Leadership section</span></label>
          <div className="form-grid form-grid--2">
            <div className="form-field"><label>Grievance / Privacy Officer</label><input type="text" value={settings.grievanceOfficer} onChange={(e) => setSettings({ ...settings, grievanceOfficer: e.target.value })} /></div>
            <div className="form-field"><label>Resume Retention (days)</label><input type="number" min={30} max={1825} value={settings.retentionDays} onChange={(e) => setSettings({ ...settings, retentionDays: Number(e.target.value) || 365 })} /></div>
          </div>
          <div><button type="submit" className="btn btn--primary">Save Settings</button></div>
        </form>
      )}
    </div>
  );
}
