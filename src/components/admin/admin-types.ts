import type { ApplicationStatus, InterviewMode, JobPosting, SubmissionStatus } from '@/lib/types';

export type AdminTab =
  | 'jobs'
  | 'applications'
  | 'interviews'
  | 'enquiries'
  | 'messages'
  | 'services'
  | 'industries'
  | 'settings';

export const STATUSES: SubmissionStatus[] = ['new', 'reviewed', 'shortlisted', 'contacted', 'closed'];

export const APP_STATUSES: ApplicationStatus[] = [
  'new',
  'reviewed',
  'shortlisted',
  'interview_scheduled',
  'interviewed',
  'selected',
  'contacted',
  'rejected',
  'closed',
];

export const APP_STATUS_LABELS: Record<ApplicationStatus, string> = {
  new: 'New',
  reviewed: 'Reviewed',
  shortlisted: 'Shortlisted',
  interview_scheduled: 'Interview Scheduled',
  interviewed: 'Interviewed',
  selected: 'Selected',
  contacted: 'Contacted',
  rejected: 'Rejected',
  closed: 'Closed',
};

export const INTERVIEW_MODES: InterviewMode[] = ['In-Person', 'Video', 'Phone'];

export interface JobFormState {
  id: string;
  title: string;
  organisation: string;
  location: string;
  city: string;
  region: string;
  category: string;
  employmentType: JobPosting['employmentType'];
  experience: string;
  salaryRange: string;
  vacancies: string;
  validThrough: string;
  summary: string;
  description: string;
  responsibilities: string;
  skills: string;
  qualifications: string;
  status: JobPosting['status'];
  emitJobSchema: boolean;
}

export const EMPTY_JOB: JobFormState = {
  id: '',
  title: '',
  organisation: '',
  location: 'India',
  city: '',
  region: '',
  category: 'Human Resources',
  employmentType: 'Full-Time',
  experience: '',
  salaryRange: '',
  vacancies: '1',
  validThrough: '',
  summary: '',
  description: '',
  responsibilities: '',
  skills: '',
  qualifications: '',
  status: 'draft',
  emitJobSchema: false,
};

export interface CandidateDraft {
  status: ApplicationStatus;
  interviewDate: string;
  interviewTime: string;
  interviewMode: InterviewMode | '';
  interviewLocation: string;
  adminNotes: string;
}

export function formatFileSize(bytes: number): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
