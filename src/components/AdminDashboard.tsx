'use client';

import { useCallback, useEffect, useState } from 'react';
import type {
  ApplicationRecord,
  ContactMessage,
  EmployerEnquiry,
  IndustryItem,
  JobPosting,
  ServiceItem,
  SiteSettings,
  SubmissionStatus,
} from '@/lib/types';

type Tab = 'jobs' | 'applications' | 'enquiries' | 'messages' | 'services' | 'industries' | 'settings';
const STATUSES: SubmissionStatus[] = ['new', 'reviewed', 'shortlisted', 'contacted', 'closed'];

const EMPTY_JOB = {
  id: '',
  title: '',
  organisation: '',
  location: 'Jaipur',
  city: 'Jaipur',
  region: 'Rajasthan',
  category: 'Advisory',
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
  const [authed, setAuthed] = useState(initialAuthed);
  const [password, setPassword] = useState('');
  const [loginErr, setLoginErr] = useState('');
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

  const loadAll = useCallback(async () => {
    const [j, a, e, m, sv, ind, st] = await Promise.all([
      fetch('/api/admin/jobs').then((r) => r.json()),
      fetch('/api/admin/applications').then((r) => r.json()),
      fetch('/api/admin/enquiries').then((r) => r.json()),
      fetch('/api/admin/messages').then((r) => r.json()),
      fetch('/api/admin/services').then((r) => r.json()),
      fetch('/api/admin/industries').then((r) => r.json()),
      fetch('/api/admin/settings').then((r) => r.json()),
    ]);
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
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAuthed(false);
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
    entity: 'applications' | 'enquiries' | 'messages',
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

  return (
    <div>
      <div className="admin-stat-row">
        <div className="admin-stat"><strong>{jobs.filter((j) => j.status === 'published').length}</strong><span>Published Jobs</span></div>
        <div className="admin-stat"><strong>{applications.length}</strong><span>Applications &amp; Resumes</span></div>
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
            ['applications', 'Applications'],
            ['enquiries', 'Employer Enquiries'],
            ['messages', 'Messages'],
            ['services', 'Services (MOA)'],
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
        <button type="button" className="admin-tab" style={{ marginLeft: 'auto' }} onClick={handleLogout}>
          Sign Out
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
                <div className="form-field"><label>Location</label><input type="text" value={jobForm.location} onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })} /></div>
                <div className="form-field"><label>Category</label><input type="text" value={jobForm.category} onChange={(e) => setJobForm({ ...jobForm, category: e.target.value })} /></div>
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

      {/* APPLICATIONS TAB */}
      {tab === 'applications' && (
        <div>
          <div style={{ marginBottom: 14 }}>
            <a className="btn btn--outline btn--sm" href="/api/admin/export/applications">Export CSV</a>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Candidate</th><th>Role / Type</th><th>Exp &amp; Location</th><th>Resume</th><th>Status</th></tr></thead>
              <tbody>
                {applications.length === 0 ? <tr><td colSpan={5}>No applications received yet.</td></tr> : applications.map((a) => (
                  <tr key={a.id}>
                    <td><strong>{a.fullName}</strong><br />{a.email}<br />{a.phone}</td>
                    <td>{a.jobTitle}<br /><small>{a.preferredRole}</small></td>
                    <td>{a.totalExperience}<br /><small>{a.currentLocation}</small></td>
                    <td>
                      <a className="btn btn--primary btn--sm" href={`/api/admin/resumes/${a.id}`}>Download CV</a>
                      <br /><small>{a.resumeOriginalName}</small>
                    </td>
                    <td>
                      <select value={a.status} onChange={(e) => updateRecordStatus('applications', a.id, e.target.value as SubmissionStatus)}>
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
                  <td>{s.vertical === 'management' ? 'Management Consultancy' : 'HR & Recruitment'}</td>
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
          <h3>Corporate Identity &amp; MOA Governance Gates</h3>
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
