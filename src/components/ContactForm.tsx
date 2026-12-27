'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';

export default function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const loadedAtRef = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      fullName: fd.get('fullName'),
      email: fd.get('email'),
      phone: fd.get('phone'),
      subject: fd.get('subject'),
      message: fd.get('message'),
      privacyConsent: fd.get('privacyConsent') === 'on',
      websiteUrl: fd.get('websiteUrl'),
      formTs: loadedAtRef.current,
    };

    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setFeedback({ ok: false, text: json.error || 'Please review your entries and retry.' });
      } else {
        setFeedback({ ok: true, text: json.message || 'Thank you for getting in touch.' });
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
    <form onSubmit={onSubmit} className="form-grid">
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="ct-ws">Website</label>
        <input id="ct-ws" name="websiteUrl" type="text" tabIndex={-1} autoComplete="off" />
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
          <label htmlFor="ct-name">Full Name <span className="req">*</span></label>
          <input id="ct-name" name="fullName" type="text" required autoComplete="name" />
        </div>
        <div className="form-field">
          <label htmlFor="ct-email">Email Address <span className="req">*</span></label>
          <input id="ct-email" name="email" type="email" required autoComplete="email" />
        </div>
      </div>

      <div className="form-grid form-grid--2">
        <div className="form-field">
          <label htmlFor="ct-phone">Phone Number (Optional)</label>
          <input id="ct-phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div className="form-field">
          <label htmlFor="ct-subject">Enquiry Type</label>
          <select id="ct-subject" name="subject" defaultValue="Manpower Recruitment">
            <option value="Manpower Recruitment">Manpower Recruitment</option>
            <option value="Placement Services">Placement Services</option>
            <option value="Payroll Services">Payroll Services</option>
            <option value="Permanent Hiring">Permanent Hiring</option>
            <option value="Candidate Enquiry">Candidate Enquiry</option>
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="ct-msg">Message <span className="req">*</span></label>
        <textarea id="ct-msg" name="message" required rows={4} />
      </div>

      <label className="checkbox-field">
        <input type="checkbox" name="privacyConsent" required />
        <span>
          I consent to my enquiry being processed as outlined in the{' '}
          <Link href="/privacy-policy" target="_blank">Privacy Policy</Link>.
        </span>
      </label>

      <div>
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting && <span className="btn-spinner" aria-hidden="true" />}
          {submitting ? 'Sending...' : 'Send Enquiry'}
        </button>
      </div>
    </form>
  );
}
