'use client';

import { Fragment } from 'react';
import type { ApplicationRecord, ApplicationStatus, InterviewMode } from '@/lib/types';
import {
  APP_STATUSES,
  APP_STATUS_LABELS,
  INTERVIEW_MODES,
  formatFileSize,
  type CandidateDraft,
} from './admin-types';

export function CandidateEditorRow({
  app,
  draft,
  colSpan,
  onChange,
  onSave,
  onClose,
}: {
  app: ApplicationRecord;
  draft: CandidateDraft;
  colSpan: number;
  onChange: (next: CandidateDraft) => void;
  onSave: () => void;
  onClose: () => void;
}) {
  const uid = `cand-edit-${app.id}`;
  return (
    <tr className="admin-detail-row">
      <td colSpan={colSpan}>
        <div className="admin-detail-box">
          {app.coverNote && (
            <div>
              <strong>Candidate Cover Note:</strong>
              <p style={{ margin: '4px 0 0', color: 'var(--color-text-muted)' }}>{app.coverNote}</p>
            </div>
          )}
          <div className="form-grid form-grid--2">
            <div className="form-field">
              <label htmlFor={`${uid}-status`}>Candidate Status</label>
              <select
                id={`${uid}-status`}
                value={draft.status}
                onChange={(e) => onChange({ ...draft, status: e.target.value as ApplicationStatus })}
              >
                {APP_STATUSES.map((s) => (
                  <option key={s} value={s}>{APP_STATUS_LABELS[s]}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor={`${uid}-mode`}>Interview Mode</label>
              <select
                id={`${uid}-mode`}
                value={draft.interviewMode}
                onChange={(e) => onChange({ ...draft, interviewMode: e.target.value as InterviewMode | '' })}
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
              <label htmlFor={`${uid}-date`}>Interview Date</label>
              <input
                id={`${uid}-date`}
                type="date"
                value={draft.interviewDate}
                onChange={(e) => onChange({ ...draft, interviewDate: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor={`${uid}-time`}>Interview Time</label>
              <input
                id={`${uid}-time`}
                type="time"
                value={draft.interviewTime}
                onChange={(e) => onChange({ ...draft, interviewTime: e.target.value })}
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor={`${uid}-venue`}>Interview Venue / Meeting Link</label>
            <input
              id={`${uid}-venue`}
              type="text"
              placeholder="Office address or Google Meet / Zoom link"
              value={draft.interviewLocation}
              onChange={(e) => onChange({ ...draft, interviewLocation: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label htmlFor={`${uid}-notes`}>Internal Recruiter / Interview Notes</label>
            <textarea
              id={`${uid}-notes`}
              rows={3}
              placeholder="Screening feedback, salary expectations, notice period, follow-up notes..."
              value={draft.adminNotes}
              onChange={(e) => onChange({ ...draft, adminNotes: e.target.value })}
            />
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn--primary btn--sm" onClick={onSave}>
              Save Update
            </button>
            <button type="button" className="btn btn--outline btn--sm" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </td>
    </tr>
  );
}

export function CandidatesTab({
  applications,
  appQuery,
  setAppQuery,
  appStatusFilter,
  setAppStatusFilter,
  editingAppId,
  appDraft,
  setAppDraft,
  onToggleEdit,
  onSaveDraft,
  onCloseEdit,
  onDeleteRequest,
}: {
  applications: ApplicationRecord[];
  appQuery: string;
  setAppQuery: (v: string) => void;
  appStatusFilter: 'all' | ApplicationStatus;
  setAppStatusFilter: (v: 'all' | ApplicationStatus) => void;
  editingAppId: string | null;
  appDraft: CandidateDraft;
  setAppDraft: (next: CandidateDraft) => void;
  onToggleEdit: (app: ApplicationRecord) => void;
  onSaveDraft: (id: string) => void;
  onCloseEdit: () => void;
  onDeleteRequest: (app: ApplicationRecord) => void;
}) {
  const filtered = applications.filter((a) => {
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

  return (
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
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6}>
                  {applications.length === 0
                    ? 'No candidate applications received yet.'
                    : 'No candidates match the current search/filter.'}
                </td>
              </tr>
            ) : (
              filtered.map((a) => {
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
                          <button type="button" className="btn btn--outline btn--sm" onClick={() => onToggleEdit(a)}>
                            {editingAppId === a.id ? 'Hide' : 'Interview / Notes'}
                          </button>
                          <button type="button" className="btn btn--outline btn--sm" onClick={() => onDeleteRequest(a)}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                    {editingAppId === a.id && (
                      <CandidateEditorRow
                        app={a}
                        draft={appDraft}
                        colSpan={6}
                        onChange={setAppDraft}
                        onSave={() => onSaveDraft(a.id)}
                        onClose={onCloseEdit}
                      />
                    )}
                  </Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function InterviewsTab({
  applications,
  editingAppId,
  appDraft,
  setAppDraft,
  onToggleEdit,
  onSaveDraft,
  onCloseEdit,
}: {
  applications: ApplicationRecord[];
  editingAppId: string | null;
  appDraft: CandidateDraft;
  setAppDraft: (next: CandidateDraft) => void;
  onToggleEdit: (app: ApplicationRecord) => void;
  onSaveDraft: (id: string) => void;
  onCloseEdit: () => void;
}) {
  const records = applications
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

  return (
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
          {records.length === 0 ? (
            <tr>
              <td colSpan={6}>
                No interviews scheduled yet. Open any candidate in <strong>Candidates &amp; CVs</strong> and click <strong>Interview / Notes</strong> to schedule.
              </td>
            </tr>
          ) : (
            records.map((a) => (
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
                      <button type="button" className="btn btn--outline btn--sm" onClick={() => onToggleEdit(a)}>
                        {editingAppId === a.id ? 'Hide' : 'Update'}
                      </button>
                      <a className="btn btn--primary btn--sm" href={`/api/admin/resumes/${a.id}`}>
                        CV
                      </a>
                    </div>
                  </td>
                </tr>
                {editingAppId === a.id && (
                  <CandidateEditorRow
                    app={a}
                    draft={appDraft}
                    colSpan={6}
                    onChange={setAppDraft}
                    onSave={() => onSaveDraft(a.id)}
                    onClose={onCloseEdit}
                  />
                )}
              </Fragment>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
