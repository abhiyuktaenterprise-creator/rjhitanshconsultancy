'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';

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
  const loadedAtRef = useRef(Date.now());
  const uid = idPrefix || (jobId ? `app-${jobId}` : 'app-general');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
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
        <div className="file-drop">
          <input
            id={`${uid}-resume`}
            name="resume"
            type="file"
            required
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          />
        </div>
        <span className="form-field__hint">
          Accepted formats: PDF, DOC, DOCX · Maximum size: 5 MB. Stored securely outside public access.
        </span>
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
          {submitting ? 'Submitting...' : jobId ? 'Submit Application' : 'Submit Resume'}
        </button>
      </div>
    </form>
  );
}
