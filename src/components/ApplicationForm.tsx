'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = new Set(['pdf', 'doc', 'docx']);

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ApplicationForm({
  jobId = '',
  preferredRole = '',
  idPrefix,
}: {
  jobId?: string;
  preferredRole?: string;
  idPrefix?: string;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const loadedAtRef = useRef(Date.now());
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uid = idPrefix || (jobId ? `app-${jobId}` : 'app-general');

  function acceptFile(file: File | null) {
    setFileError('');
    if (!file) {
      setSelectedFile(null);
      return;
    }
    const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
    if (!ALLOWED_EXT.has(ext)) {
      setSelectedFile(null);
      setFileError('Only PDF, DOC, and DOCX files are accepted.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    if (file.size > MAX_BYTES) {
      setSelectedFile(null);
      setFileError('Resume size must be 5 MB or smaller.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setSelectedFile(file);
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0] ?? null;
    if (!file) return;
    acceptFile(file);
    if (fileInputRef.current && e.dataTransfer.files.length > 0) {
      try {
        fileInputRef.current.files = e.dataTransfer.files;
      } catch {
        // Fallback: state holds selectedFile and FormData appends it explicitly
      }
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (fileError) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (selectedFile) data.set('resume', selectedFile);
    data.set('formTs', String(loadedAtRef.current));
    if (jobId) data.set('jobId', jobId);

    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/applications', { method: 'POST', body: data });
      const json = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok) {
        setFeedback({ ok: false, text: json.error || 'Please review your entries and retry.' });
      } else {
        setFeedback({
          ok: true,
          text: json.message || 'Your profile and resume have been received securely.',
        });
        form.reset();
        setSelectedFile(null);
        setFileError('');
        loadedAtRef.current = Date.now();
      }
    } catch {
      setFeedback({ ok: false, text: 'Network issue occurred. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="form-grid" encType="multipart/form-data">
      <div className="hp-field" aria-hidden="true">
        <label htmlFor={`${uid}-ws`}>Website</label>
        <input id={`${uid}-ws`} name="websiteUrl" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {feedback && (
        <div
          className={`rjh-alert ${feedback.ok ? 'rjh-alert--success' : 'rjh-alert--error'}`}
          role="status"
          aria-live="polite"
        >
          {feedback.text}
        </div>
      )}

      <div className="form-grid form-grid--2">
        <div className="form-field">
          <label htmlFor={`${uid}-name`}>Full Name <span className="req">*</span></label>
          <input id={`${uid}-name`} name="fullName" type="text" required autoComplete="name" />
        </div>
        <div className="form-field">
          <label htmlFor={`${uid}-email`}>Email Address <span className="req">*</span></label>
          <input id={`${uid}-email`} name="email" type="email" required autoComplete="email" />
        </div>
      </div>

      <div className="form-grid form-grid--2">
        <div className="form-field">
          <label htmlFor={`${uid}-phone`}>Mobile Number <span className="req">*</span></label>
          <input id={`${uid}-phone`} name="phone" type="tel" required autoComplete="tel" />
        </div>
        <div className="form-field">
          <label htmlFor={`${uid}-loc`}>Current Location <span className="req">*</span></label>
          <input id={`${uid}-loc`} name="currentLocation" type="text" required placeholder="e.g., City, State (India)" />
        </div>
      </div>

      <div className="form-grid form-grid--2">
        <div className="form-field">
          <label htmlFor={`${uid}-exp`}>Total Experience <span className="req">*</span></label>
          <input id={`${uid}-exp`} name="totalExperience" type="text" required placeholder="e.g., Fresher / 3 years" />
        </div>
        <div className="form-field">
          <label htmlFor={`${uid}-role`}>Preferred Job Role <span className="req">*</span></label>
          <input id={`${uid}-role`} name="preferredRole" type="text" required defaultValue={preferredRole} />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor={`${uid}-resume`}>Resume Upload <span className="req">*</span></label>
        <div
          className={`file-drop${dragActive ? ' is-drag-active' : ''}${selectedFile ? ' has-file' : ''}${fileError ? ' has-error' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            id={`${uid}-resume`}
            name="resume"
            type="file"
            required={!selectedFile}
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={(e) => acceptFile(e.target.files?.[0] ?? null)}
          />
          {selectedFile && (
            <div className="file-drop__meta" role="status" aria-live="polite">
              <span>
                Attached: <strong>{selectedFile.name}</strong> ({formatBytes(selectedFile.size)})
              </span>
              <button
                type="button"
                className="file-drop__clear"
                onClick={() => {
                  setSelectedFile(null);
                  setFileError('');
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
              >
                Remove
              </button>
            </div>
          )}
        </div>
        {fileError ? (
          <span className="form-field__error" role="alert">{fileError}</span>
        ) : (
          <span className="form-field__hint">
            Drag &amp; drop or choose PDF, DOC, DOCX · Max 5 MB. Stored securely outside public access.
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor={`${uid}-note`}>Brief Note (Optional)</label>
        <textarea id={`${uid}-note`} name="coverNote" rows={3} />
      </div>

      <label className="checkbox-field">
        <input type="checkbox" name="privacyConsent" value="true" required />
        <span>
          I consent to RJHITANSH Consultancies Private Limited collecting and storing my details and
          resume strictly for recruitment evaluation in accordance with the{' '}
          <Link href="/privacy-policy" target="_blank">Privacy Policy</Link>.
        </span>
      </label>

      <div>
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting && <span className="btn-spinner" aria-hidden="true" />}
          {submitting ? 'Submitting...' : jobId ? 'Submit Application' : 'Submit Resume'}
        </button>
      </div>
    </form>
  );
}
