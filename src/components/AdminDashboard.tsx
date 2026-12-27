'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import type {
  ApplicationRecord,
  ApplicationStatus,
  ContactMessage,
  EmployerEnquiry,
  IndustryItem,
  JobPosting,
  ServiceItem,
  SiteSettings,
  SubmissionStatus,
} from '@/lib/types';
import AdminLoginForm from './admin/AdminLoginForm';
import { CandidatesTab, InterviewsTab } from './admin/CandidatesTab';
import { EnquiriesTab, IndustriesTab, MessagesTab, ServicesTab, SettingsTab } from './admin/CatalogTabs';
import ConfirmDialog from './admin/ConfirmDialog';
import JobsTab from './admin/JobsTab';
import { EMPTY_JOB, type AdminTab, type CandidateDraft, type JobFormState } from './admin/admin-types';

const TAB_LIST: [AdminTab, string][] = [
  ['jobs', 'Jobs'],
  ['applications', 'Candidates & CVs'],
  ['interviews', 'Interviews'],
  ['enquiries', 'Employer Enquiries'],
  ['messages', 'Messages'],
  ['services', 'Services'],
  ['industries', 'Industries'],
  ['settings', 'Settings & Approvals'],
];

interface PendingConfirm {
  title: string;
  message: string;
  confirmLabel?: string;
  action: () => Promise<void>;
}

export default function AdminDashboard({
  initialAuthed,
  envConfigured,
}: {
  initialAuthed: boolean;
  envConfigured: boolean;
}) {
  const router = useRouter();
  const [authed, setAuthed] = useState(initialAuthed);
  const [loading, setLoading] = useState(initialAuthed);
  const [loginErr, setLoginErr] = useState('');
  const [logoutMsg, setLogoutMsg] = useState('');
  const [loggingOut, setLoggingOut] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [tab, setTab] = useState<AdminTab>('jobs');

  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [enquiries, setEnquiries] = useState<EmployerEnquiry[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [industries, setIndustries] = useState<IndustryItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  const [jobForm, setJobForm] = useState<JobFormState>(EMPTY_JOB);
  const [newInd, setNewInd] = useState({ name: '', summary: '' });
  const [appQuery, setAppQuery] = useState('');
  const [appStatusFilter, setAppStatusFilter] = useState<'all' | ApplicationStatus>('all');
  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [appDraft, setAppDraft] = useState<CandidateDraft>({
    status: 'new',
    interviewDate: '',
    interviewTime: '',
    interviewMode: '',
    interviewLocation: '',
    adminNotes: '',
  });
  const [confirmState, setConfirmState] = useState<PendingConfirm | null>(null);
  const [confirmBusy, setConfirmBusy] = useState(false);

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
    const responses = await Promise.all(endpoints.map((url) => fetch(url, { cache: 'no-store' })));
    if (responses.some((r) => r.status === 401)) {
      setAuthed(false);
      setLoginErr('Your session expired. Please sign in again.');
      setLoading(false);
      return;
    }
    if (responses.some((r) => !r.ok)) {
      setNotice({ ok: false, text: 'Some admin records failed to load. Please retry.' });
      setLoading(false);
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
    setLoading(false);
  }, []);

  useEffect(() => {
    if (authed) {
      setLoading(true);
      loadAll().catch(() => {
        setNotice({ ok: false, text: 'Could not load admin data.' });
        setLoading(false);
      });
    }
  }, [authed, loadAll]);

  async function mutate(url: string, init: RequestInit, okText: string): Promise<boolean> {
    try {
      const res = await fetch(url, init);
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.status === 401) {
        setAuthed(false);
        setLoginErr('Your session expired. Please sign in again.');
        return false;
      }
      if (!res.ok) {
        setNotice({ ok: false, text: data.error || 'Action failed. Please try again.' });
        return false;
      }
      setNotice({ ok: true, text: okText });
      await loadAll();
      return true;
    } catch {
      setNotice({ ok: false, text: 'Network error occurred. Please retry.' });
      return false;
    }
  }

  async function handleLogin(password: string) {
    setLoginErr('');
    setLogoutMsg('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) {
      setLoginErr(data.error || 'Login failed.');
      return;
    }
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
      setLoginErr('');
      setLogoutMsg('You have been logged out successfully.');
      setAuthed(false);
      window.dispatchEvent(new CustomEvent('rjh:auth-changed'));
      window.location.replace('/');
    } catch {
      setNotice({ ok: false, text: 'Network error while logging out. Please try again.' });
    } finally {
      setLoggingOut(false);
    }
  }

  async function handleSaveJob(e: React.FormEvent) {
    e.preventDefault();
    const isEdit = Boolean(jobForm.id);
    const ok = await mutate(
      '/api/admin/jobs',
      {
        method: isEdit ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobForm),
      },
      isEdit ? 'Job updated.' : 'Job created.'
    );
    if (ok) setJobForm(EMPTY_JOB);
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

  async function runConfirmedAction() {
    if (!confirmState) return;
    setConfirmBusy(true);
    try {
      await confirmState.action();
    } finally {
      setConfirmBusy(false);
      setConfirmState(null);
    }
  }

  if (!authed) {
    return (
      <AdminLoginForm
        envConfigured={envConfigured}
        loginErr={loginErr}
        logoutMsg={logoutMsg}
        onLogin={handleLogin}
      />
    );
  }

  const scheduledInterviewCount = applications.filter(
    (a) => a.status === 'interview_scheduled' || Boolean(a.interviewDate)
  ).length;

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
        <div
          className={`rjh-alert admin-notice-sticky ${notice.ok ? 'rjh-alert--success' : 'rjh-alert--error'}`}
          role="status"
          aria-live="polite"
        >
          {notice.text}
        </div>
      )}

      <div className="admin-tabs" role="tablist" aria-label="Admin sections">
        {TAB_LIST.map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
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

      {loading ? (
        <div className="card" aria-busy="true" aria-label="Loading admin records">
          <div className="skeleton skeleton--row" />
          <div className="skeleton skeleton--row" />
          <div className="skeleton skeleton--row" />
        </div>
      ) : (
        <div className="admin-panel" key={tab} role="tabpanel">
          {tab === 'jobs' && (
            <JobsTab
              jobs={jobs}
              jobForm={jobForm}
              setJobForm={setJobForm}
              onSave={handleSaveJob}
              onDeleteRequest={(job) =>
                setConfirmState({
                  title: 'Delete Job Posting?',
                  message: `Permanently delete "${job.title}"? This action cannot be undone.`,
                  action: async () => {
                    await mutate(`/api/admin/jobs?id=${encodeURIComponent(job.id)}`, { method: 'DELETE' }, 'Job deleted.');
                  },
                })
              }
            />
          )}

          {tab === 'applications' && (
            <CandidatesTab
              applications={applications}
              appQuery={appQuery}
              setAppQuery={setAppQuery}
              appStatusFilter={appStatusFilter}
              setAppStatusFilter={setAppStatusFilter}
              editingAppId={editingAppId}
              appDraft={appDraft}
              setAppDraft={setAppDraft}
              onToggleEdit={openApplicationEditor}
              onSaveDraft={async (id) => {
                const ok = await mutate(
                  '/api/admin/applications',
                  {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id, ...appDraft }),
                  },
                  'Interview & candidate notes saved.'
                );
                if (ok) setEditingAppId(null);
              }}
              onCloseEdit={() => setEditingAppId(null)}
              onDeleteRequest={(app) =>
                setConfirmState({
                  title: 'Delete Candidate & CV?',
                  message: `Permanently delete ${app.fullName}'s application and stored resume file?`,
                  action: async () => {
                    const ok = await mutate(
                      `/api/admin/applications?id=${encodeURIComponent(app.id)}`,
                      { method: 'DELETE' },
                      'Candidate application and resume deleted.'
                    );
                    if (ok && editingAppId === app.id) setEditingAppId(null);
                  },
                })
              }
            />
          )}

          {tab === 'interviews' && (
            <InterviewsTab
              applications={applications}
              editingAppId={editingAppId}
              appDraft={appDraft}
              setAppDraft={setAppDraft}
              onToggleEdit={openApplicationEditor}
              onSaveDraft={async (id) => {
                const ok = await mutate(
                  '/api/admin/applications',
                  {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id, ...appDraft }),
                  },
                  'Interview updated.'
                );
                if (ok) setEditingAppId(null);
              }}
              onCloseEdit={() => setEditingAppId(null)}
            />
          )}

          {tab === 'enquiries' && (
            <EnquiriesTab
              enquiries={enquiries}
              onStatusChange={(id, status: SubmissionStatus) =>
                mutate(
                  '/api/admin/enquiries',
                  {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id, status }),
                  },
                  'Enquiry status updated.'
                )
              }
              onDeleteRequest={(eq) =>
                setConfirmState({
                  title: 'Delete Employer Enquiry?',
                  message: `Permanently delete the enquiry from "${eq.companyName}"?`,
                  action: async () => {
                    await mutate(
                      `/api/admin/enquiries?id=${encodeURIComponent(eq.id)}`,
                      { method: 'DELETE' },
                      'Employer enquiry deleted.'
                    );
                  },
                })
              }
            />
          )}

          {tab === 'messages' && (
            <MessagesTab
              messages={messages}
              onStatusChange={(id, status: SubmissionStatus) =>
                mutate(
                  '/api/admin/messages',
                  {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id, status }),
                  },
                  'Message status updated.'
                )
              }
              onDeleteRequest={(m) =>
                setConfirmState({
                  title: 'Delete Contact Message?',
                  message: `Permanently delete the message from ${m.fullName}?`,
                  action: async () => {
                    await mutate(
                      `/api/admin/messages?id=${encodeURIComponent(m.id)}`,
                      { method: 'DELETE' },
                      'Contact message deleted.'
                    );
                  },
                })
              }
            />
          )}

          {tab === 'services' && (
            <ServicesTab
              services={services}
              onToggle={(svc) =>
                mutate(
                  '/api/admin/services',
                  {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      id: svc.id,
                      status: svc.status === 'published' ? 'draft' : 'published',
                    }),
                  },
                  `${svc.title} updated.`
                )
              }
            />
          )}

          {tab === 'industries' && (
            <IndustriesTab
              industries={industries}
              newInd={newInd}
              setNewInd={setNewInd}
              onAdd={async (e) => {
                e.preventDefault();
                if (!newInd.name.trim()) return;
                const ok = await mutate(
                  '/api/admin/industries',
                  {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ...newInd, status: 'draft' }),
                  },
                  'Industry added as draft.'
                );
                if (ok) setNewInd({ name: '', summary: '' });
              }}
              onToggle={(ind) =>
                mutate(
                  '/api/admin/industries',
                  {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      id: ind.id,
                      status: ind.status === 'published' ? 'draft' : 'published',
                    }),
                  },
                  `${ind.name} updated.`
                )
              }
              onDeleteRequest={(ind) =>
                setConfirmState({
                  title: 'Delete Industry?',
                  message: `Permanently delete "${ind.name}"?`,
                  action: async () => {
                    await mutate(
                      `/api/admin/industries?id=${encodeURIComponent(ind.id)}`,
                      { method: 'DELETE' },
                      'Industry deleted.'
                    );
                  },
                })
              }
            />
          )}

          {tab === 'settings' && settings && (
            <SettingsTab
              settings={settings}
              setSettings={setSettings}
              onSave={(e) => {
                e.preventDefault();
                mutate(
                  '/api/admin/settings',
                  {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(settings),
                  },
                  'Settings and approval gates saved.'
                );
              }}
            />
          )}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(confirmState)}
        title={confirmState?.title || ''}
        message={confirmState?.message || ''}
        confirmLabel={confirmState?.confirmLabel}
        busy={confirmBusy}
        onConfirm={runConfirmedAction}
        onCancel={() => {
          if (!confirmBusy) setConfirmState(null);
        }}
      />
    </div>
  );
}
