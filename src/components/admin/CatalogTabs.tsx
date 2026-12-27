'use client';

import type {
  ContactMessage,
  EmployerEnquiry,
  IndustryItem,
  ServiceItem,
  SiteSettings,
  SubmissionStatus,
} from '@/lib/types';
import { STATUSES } from './admin-types';

export function EnquiriesTab({
  enquiries,
  onStatusChange,
  onDeleteRequest,
}: {
  enquiries: EmployerEnquiry[];
  onStatusChange: (id: string, status: SubmissionStatus) => void;
  onDeleteRequest: (eq: EmployerEnquiry) => void;
}) {
  return (
    <div>
      <div style={{ marginBottom: 14 }}>
        <a className="btn btn--outline btn--sm" href="/api/admin/export/enquiries">Export CSV</a>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Company &amp; Contact</th>
              <th>Service &amp; Requirement</th>
              <th>Message</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.length === 0 ? (
              <tr><td colSpan={5}>No employer enquiries yet.</td></tr>
            ) : (
              enquiries.map((eq) => (
                <tr key={eq.id}>
                  <td>
                    <strong>{eq.companyName}</strong>
                    <br />
                    {eq.contactPerson}
                    <br />
                    {eq.businessEmail}
                    <br />
                    {eq.phone}
                  </td>
                  <td>
                    {eq.serviceType && <><strong>{eq.serviceType}</strong><br /></>}
                    {eq.hiringRequirement}
                    <br />
                    <small>
                      {[eq.location, eq.vacancies ? `Vacancies: ${eq.vacancies}` : '']
                        .filter(Boolean)
                        .join(' · ')}
                    </small>
                  </td>
                  <td>{eq.message}</td>
                  <td>
                    <label className="sr-only" htmlFor={`enq-st-${eq.id}`}>Status for {eq.companyName}</label>
                    <select
                      id={`enq-st-${eq.id}`}
                      value={eq.status}
                      onChange={(e) => onStatusChange(eq.id, e.target.value as SubmissionStatus)}
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>
                    <button type="button" className="btn btn--outline btn--sm" onClick={() => onDeleteRequest(eq)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function MessagesTab({
  messages,
  onStatusChange,
  onDeleteRequest,
}: {
  messages: ContactMessage[];
  onStatusChange: (id: string, status: SubmissionStatus) => void;
  onDeleteRequest: (m: ContactMessage) => void;
}) {
  return (
    <div>
      <div style={{ marginBottom: 14 }}>
        <a className="btn btn--outline btn--sm" href="/api/admin/export/messages">Export CSV</a>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Sender</th>
              <th>Subject</th>
              <th>Message</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {messages.length === 0 ? (
              <tr><td colSpan={5}>No contact messages yet.</td></tr>
            ) : (
              messages.map((m) => (
                <tr key={m.id}>
                  <td>
                    <strong>{m.fullName}</strong>
                    <br />
                    {m.email}
                    <br />
                    {m.phone}
                  </td>
                  <td>{m.subject}</td>
                  <td>{m.message}</td>
                  <td>
                    <label className="sr-only" htmlFor={`msg-st-${m.id}`}>Status for {m.fullName}</label>
                    <select
                      id={`msg-st-${m.id}`}
                      value={m.status}
                      onChange={(e) => onStatusChange(m.id, e.target.value as SubmissionStatus)}
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>
                    <button type="button" className="btn btn--outline btn--sm" onClick={() => onDeleteRequest(m)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ServicesTab({
  services,
  onToggle,
}: {
  services: ServiceItem[];
  onToggle: (svc: ServiceItem) => void;
}) {
  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead><tr><th>Service</th><th>Vertical</th><th>Summary</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.id}>
              <td><strong>{s.title}</strong></td>
              <td>{s.vertical === 'hr' ? 'HR, Recruitment & Payroll' : 'HR & Recruitment'}</td>
              <td>{s.summary}</td>
              <td><span className="admin-status-pill">{s.status}</span></td>
              <td>
                <button type="button" className="btn btn--outline btn--sm" onClick={() => onToggle(s)}>
                  {s.status === 'published' ? 'Move to Draft' : 'Approve & Publish'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function IndustriesTab({
  industries,
  newInd,
  setNewInd,
  onAdd,
  onToggle,
  onDeleteRequest,
}: {
  industries: IndustryItem[];
  newInd: { name: string; summary: string };
  setNewInd: (next: { name: string; summary: string }) => void;
  onAdd: (e: React.FormEvent) => void;
  onToggle: (ind: IndustryItem) => void;
  onDeleteRequest: (ind: IndustryItem) => void;
}) {
  return (
    <div className="form-grid" style={{ gap: 24 }}>
      <form onSubmit={onAdd} className="card form-grid">
        <h3>Add Confirmed Industry</h3>
        <div className="form-grid form-grid--2">
          <div className="form-field">
            <label htmlFor="ind-new-name">Industry Name *</label>
            <input id="ind-new-name" type="text" required value={newInd.name} onChange={(e) => setNewInd({ ...newInd, name: e.target.value })} />
          </div>
          <div className="form-field">
            <label htmlFor="ind-new-summary">Short Summary</label>
            <input id="ind-new-summary" type="text" value={newInd.summary} onChange={(e) => setNewInd({ ...newInd, summary: e.target.value })} />
          </div>
        </div>
        <div><button type="submit" className="btn btn--primary btn--sm">Add as Draft</button></div>
      </form>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Name</th><th>Summary</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {industries.length === 0 ? (
              <tr><td colSpan={4}>No industries configured.</td></tr>
            ) : (
              industries.map((ind) => (
                <tr key={ind.id}>
                  <td><strong>{ind.name}</strong></td>
                  <td>{ind.summary}</td>
                  <td><span className="admin-status-pill">{ind.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button type="button" className="btn btn--outline btn--sm" onClick={() => onToggle(ind)}>
                        {ind.status === 'published' ? 'Draft' : 'Publish'}
                      </button>
                      <button type="button" className="btn btn--outline btn--sm" onClick={() => onDeleteRequest(ind)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function SettingsTab({
  settings,
  setSettings,
  onSave,
}: {
  settings: SiteSettings;
  setSettings: (next: SiteSettings) => void;
  onSave: (e: React.FormEvent) => void;
}) {
  return (
    <form onSubmit={onSave} className="card form-grid">
      <h3>Corporate Identity &amp; Display Settings</h3>
      <div className="form-grid form-grid--2">
        <div className="form-field">
          <label htmlFor="set-email">Public Email</label>
          <input id="set-email" type="email" value={settings.contactEmail} onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })} />
        </div>
        <div className="form-field">
          <label htmlFor="set-phone">Public Phone</label>
          <input id="set-phone" type="text" value={settings.contactPhone} onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })} />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="set-address">Registered Office Address</label>
        <textarea id="set-address" rows={2} value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })} />
      </div>
      <div className="form-grid form-grid--2">
        <div className="form-field">
          <label htmlFor="set-linkedin">LinkedIn URL (HTTPS)</label>
          <input id="set-linkedin" type="text" value={settings.linkedinUrl} onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })} />
        </div>
        <div className="form-field">
          <label htmlFor="set-maps">Google Maps Embed URL (HTTPS)</label>
          <input id="set-maps" type="text" value={settings.mapsEmbedUrl} onChange={(e) => setSettings({ ...settings, mapsEmbedUrl: e.target.value })} />
        </div>
      </div>
      <label className="checkbox-field" htmlFor="set-addr-verified">
        <input id="set-addr-verified" type="checkbox" checked={settings.addressVerified} onChange={(e) => setSettings({ ...settings, addressVerified: e.target.checked })} />
        <span>Office pin verified — enable Google Maps embed</span>
      </label>
      <label className="checkbox-field" htmlFor="set-hr-approved">
        <input id="set-hr-approved" type="checkbox" checked={settings.hrVerticalApproved} onChange={(e) => setSettings({ ...settings, hrVerticalApproved: e.target.checked })} />
        <span>Approve HR &amp; Recruitment Solutions vertical for public display</span>
      </label>
      <label className="checkbox-field" htmlFor="set-show-ind">
        <input id="set-show-ind" type="checkbox" checked={settings.showIndustries} onChange={(e) => setSettings({ ...settings, showIndustries: e.target.checked })} />
        <span>Display published Industries grid publicly</span>
      </label>
      <label className="checkbox-field" htmlFor="set-show-lead">
        <input id="set-show-lead" type="checkbox" checked={settings.showLeadership} onChange={(e) => setSettings({ ...settings, showLeadership: e.target.checked })} />
        <span>Display verified Leadership section</span>
      </label>
      <div className="form-grid form-grid--2">
        <div className="form-field">
          <label htmlFor="set-grievance">Grievance / Privacy Officer</label>
          <input id="set-grievance" type="text" value={settings.grievanceOfficer} onChange={(e) => setSettings({ ...settings, grievanceOfficer: e.target.value })} />
        </div>
        <div className="form-field">
          <label htmlFor="set-retention">Resume Retention (days)</label>
          <input id="set-retention" type="number" min={30} max={1825} value={settings.retentionDays} onChange={(e) => setSettings({ ...settings, retentionDays: Number(e.target.value) || 365 })} />
        </div>
      </div>
      <div><button type="submit" className="btn btn--primary">Save Settings</button></div>
    </form>
  );
}
