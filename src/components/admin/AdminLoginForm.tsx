'use client';

import { useState } from 'react';

export default function AdminLoginForm({
  envConfigured,
  loginErr,
  logoutMsg,
  onLogin,
}: {
  envConfigured: boolean;
  loginErr: string;
  logoutMsg: string;
  onLogin: (password: string) => Promise<void>;
}) {
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onLogin(password);
      setPassword('');
    } finally {
      setSubmitting(false);
    }
  }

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
        {logoutMsg && (
          <div className="rjh-alert rjh-alert--success" role="status" aria-live="polite">
            {logoutMsg}
          </div>
        )}
        {loginErr && (
          <div className="rjh-alert rjh-alert--error" role="alert">
            {loginErr}
          </div>
        )}
        <form onSubmit={handleSubmit} className="form-grid">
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
            <button type="submit" className="btn btn--primary" disabled={!envConfigured || submitting}>
              {submitting && <span className="btn-spinner" aria-hidden="true" />}
              {submitting ? 'Signing In...' : 'Sign In'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
