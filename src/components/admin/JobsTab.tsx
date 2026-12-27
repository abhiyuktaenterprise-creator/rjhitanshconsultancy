'use client';

import type { JobPosting } from '@/lib/types';
import { EMPTY_JOB, type JobFormState } from './admin-types';

export default function JobsTab({
  jobs,
  jobForm,
  setJobForm,
  onSave,
  onDeleteRequest,
}: {
  jobs: JobPosting[];
  jobForm: JobFormState;
  setJobForm: (next: JobFormState) => void;
  onSave: (e: React.FormEvent) => void;
  onDeleteRequest: (job: JobPosting) => void;
}) {
  return (
    <div className="form-grid" style={{ gap: 28 }}>
      <div className="card">
        <h3>{jobForm.id ? 'Edit Job' : 'Add New Job'}</h3>
        <form onSubmit={onSave} className="form-grid">
          <div className="form-grid form-grid--2">
            <div className="form-field">
              <label htmlFor="job-form-title">Job Title *</label>
              <input id="job-form-title" type="text" required value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })} />
            </div>
            <div className="form-field">
              <label htmlFor="job-form-org">Organisation (if approved)</label>
              <input id="job-form-org" type="text" value={jobForm.organisation} onChange={(e) => setJobForm({ ...jobForm, organisation: e.target.value })} />
            </div>
          </div>
          <div className="form-grid form-grid--2">
            <div className="form-field">
              <label htmlFor="job-form-location">Location</label>
              <input id="job-form-location" type="text" placeholder="e.g., Pan India / Mumbai" value={jobForm.location} onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })} />
            </div>
            <div className="form-field">
              <label htmlFor="job-form-category">Category</label>
              <input id="job-form-category" type="text" placeholder="e.g., Sales, IT, Operations" value={jobForm.category} onChange={(e) => setJobForm({ ...jobForm, category: e.target.value })} />
            </div>
          </div>
          <div className="form-grid form-grid--2">
            <div className="form-field">
              <label htmlFor="job-form-city">City (Optional)</label>
              <input id="job-form-city" type="text" placeholder="e.g., Mumbai" value={jobForm.city} onChange={(e) => setJobForm({ ...jobForm, city: e.target.value })} />
            </div>
            <div className="form-field">
              <label htmlFor="job-form-region">State / Region (Optional)</label>
              <input id="job-form-region" type="text" placeholder="e.g., Maharashtra" value={jobForm.region} onChange={(e) => setJobForm({ ...jobForm, region: e.target.value })} />
            </div>
          </div>
          <div className="form-grid form-grid--2">
            <div className="form-field">
              <label htmlFor="job-form-salary">Salary Range (Optional)</label>
              <input id="job-form-salary" type="text" placeholder="e.g., ₹4–6 LPA" value={jobForm.salaryRange} onChange={(e) => setJobForm({ ...jobForm, salaryRange: e.target.value })} />
            </div>
            <div className="form-field">
              <label htmlFor="job-form-vac">Vacancies</label>
              <input id="job-form-vac" type="text" placeholder="1" value={jobForm.vacancies} onChange={(e) => setJobForm({ ...jobForm, vacancies: e.target.value })} />
            </div>
          </div>
          <div className="form-grid form-grid--2">
            <div className="form-field">
              <label htmlFor="job-form-type">Employment Type</label>
              <select id="job-form-type" value={jobForm.employmentType} onChange={(e) => setJobForm({ ...jobForm, employmentType: e.target.value as JobPosting['employmentType'] })}>
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="job-form-exp">Experience</label>
              <input id="job-form-exp" type="text" placeholder="e.g., 2–5 years" value={jobForm.experience} onChange={(e) => setJobForm({ ...jobForm, experience: e.target.value })} />
            </div>
          </div>
          <div className="form-grid form-grid--2">
            <div className="form-field">
              <label htmlFor="job-form-deadline">Deadline</label>
              <input id="job-form-deadline" type="date" value={jobForm.validThrough} onChange={(e) => setJobForm({ ...jobForm, validThrough: e.target.value })} />
            </div>
            <div className="form-field">
              <label htmlFor="job-form-status">Status</label>
              <select id="job-form-status" value={jobForm.status} onChange={(e) => setJobForm({ ...jobForm, status: e.target.value as JobPosting['status'] })}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="job-form-summary">Short Summary</label>
            <input id="job-form-summary" type="text" value={jobForm.summary} onChange={(e) => setJobForm({ ...jobForm, summary: e.target.value })} />
          </div>
          <div className="form-field">
            <label htmlFor="job-form-desc">Full Description</label>
            <textarea id="job-form-desc" rows={4} value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })} />
          </div>
          <div className="form-grid form-grid--2">
            <div className="form-field">
              <label htmlFor="job-form-resp">Responsibilities (one per line)</label>
              <textarea id="job-form-resp" rows={3} value={jobForm.responsibilities} onChange={(e) => setJobForm({ ...jobForm, responsibilities: e.target.value })} />
            </div>
            <div className="form-field">
              <label htmlFor="job-form-skills">Required Skills (one per line)</label>
              <textarea id="job-form-skills" rows={3} value={jobForm.skills} onChange={(e) => setJobForm({ ...jobForm, skills: e.target.value })} />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="job-form-qual">Qualifications (one per line)</label>
            <textarea id="job-form-qual" rows={2} value={jobForm.qualifications} onChange={(e) => setJobForm({ ...jobForm, qualifications: e.target.value })} />
          </div>
          <label className="checkbox-field" htmlFor="job-form-schema">
            <input id="job-form-schema" type="checkbox" checked={jobForm.emitJobSchema} onChange={(e) => setJobForm({ ...jobForm, emitJobSchema: e.target.checked })} />
            <span>Emit <code>JobPosting</code> structured data (check ONLY for genuine active vacancies)</span>
          </label>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn--primary">
              {jobForm.id ? 'Update Job' : 'Create Job'}
            </button>
            {jobForm.id && (
              <button type="button" className="btn btn--outline" onClick={() => setJobForm(EMPTY_JOB)}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Location &amp; Type</th>
              <th>Status</th>
              <th>Schema</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.length === 0 ? (
              <tr><td colSpan={5}>No jobs created yet.</td></tr>
            ) : (
              jobs.map((j) => (
                <tr key={j.id}>
                  <td>
                    <strong>{j.title}</strong>
                    <br />
                    <small>/careers/{j.slug}</small>
                  </td>
                  <td>{j.location} · {j.employmentType}</td>
                  <td><span className="admin-status-pill">{j.status}</span></td>
                  <td>{j.emitJobSchema ? 'Active' : 'Off'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        onClick={() =>
                          setJobForm({
                            ...EMPTY_JOB,
                            ...j,
                            responsibilities: j.responsibilities.join('\n'),
                            skills: j.skills.join('\n'),
                            qualifications: j.qualifications.join('\n'),
                          })
                        }
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        onClick={() => onDeleteRequest(j)}
                      >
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
