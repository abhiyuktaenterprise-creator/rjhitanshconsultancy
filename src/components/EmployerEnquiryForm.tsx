'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';

export default function EmployerEnquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const loadedAtRef = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      companyName: fd.get('companyName'),
      contactPerson: fd.get('contactPerson'),
      businessEmail: fd.get('businessEmail'),
      phone: fd.get('phone'),
      serviceType: fd.get('serviceType'),
      location: fd.get('location'),
      hiringRequirement: fd.get('hiringRequirement'),
      vacancies: fd.get('vacancies'),
      message: fd.get('message'),
      privacyConsent: fd.get('privacyConsent') === 'on',
      websiteUrl: fd.get('websiteUrl'),
      formTs: loadedAtRef.current,
    };

    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setFeedback({ ok: false, text: json.error || 'Please review your entries and retry.' });
      } else {
        setFeedback({
          ok: true,
          text: json.message || 'Thank you for sharing your hiring requirement.',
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
    <form onSubmit={onSubmit} className="form-grid">
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="emp-ws">Website</label>
        <input id="emp-ws" name="websiteUrl" type="text" tabIndex={-1} autoComplete="off" />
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
          <label htmlFor="emp-company">Company Name <span className="req">*</span></label>
          <input id="emp-company" name="companyName" type="text" required />
        </div>
        <div className="form-field">
          <label htmlFor="emp-person">Contact Person <span className="req">*</span></label>
          <input id="emp-person" name="contactPerson" type="text" required />
        </div>
      </div>

      <div className="form-grid form-grid--2">
        <div className="form-field">
          <label htmlFor="emp-email">Business Email <span className="req">*</span></label>
          <input id="emp-email" name="businessEmail" type="email" required />
        </div>
        <div className="form-field">
          <label htmlFor="emp-phone">Phone Number <span className="req">*</span></label>
          <input id="emp-phone" name="phone" type="tel" required />
        </div>
      </div>

      <div className="form-grid form-grid--2">
        <div className="form-field">
          <label htmlFor="emp-service">Service Needed</label>
          <select id="emp-service" name="serviceType" defaultValue="Manpower Recruitment">
            <option value="Manpower Recruitment">Manpower Recruitment</option>
            <option value="Placement Services">Placement Services</option>
            <option value="Payroll Services">Payroll Services</option>
            <option value="Permanent Hiring">Permanent Hiring</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="emp-location">Location / City</label>
          <input id="emp-location" name="location" type="text" placeholder="e.g., Pan India / Mumbai" />
        </div>
      </div>

      <div className="form-grid form-grid--2">
        <div className="form-field">
          <label htmlFor="emp-req">Hiring Requirement <span className="req">*</span></label>
          <input id="emp-req" name="hiringRequirement" type="text" required placeholder="e.g., Operations Manager" />
        </div>
        <div className="form-field">
          <label htmlFor="emp-vac">Number of Vacancies</label>
          <input id="emp-vac" name="vacancies" type="number" min={1} placeholder="1" />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="emp-msg">Message <span className="req">*</span></label>
        <textarea id="emp-msg" name="message" required rows={4} />
      </div>

      <label className="checkbox-field">
        <input type="checkbox" name="privacyConsent" required />
        <span>
          I agree to the processing of this enquiry in line with the{' '}
          <Link href="/privacy-policy" target="_blank">Privacy Policy</Link>.
        </span>
      </label>

      <div>
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting && <span className="btn-spinner" aria-hidden="true" />}
          {submitting ? 'Submitting...' : 'Submit Hiring Requirement'}
        </button>
      </div>
    </form>
  );
}
