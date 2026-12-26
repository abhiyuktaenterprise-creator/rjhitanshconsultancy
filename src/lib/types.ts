export type SubmissionStatus = 'new' | 'reviewed' | 'shortlisted' | 'contacted' | 'closed';

export type ApplicationStatus =
  | 'new'
  | 'reviewed'
  | 'shortlisted'
  | 'interview_scheduled'
  | 'interviewed'
  | 'selected'
  | 'contacted'
  | 'rejected'
  | 'closed';

export type InterviewMode = 'In-Person' | 'Video' | 'Phone';

export interface SiteSettings {
  companyName: string;
  brandShort: string;
  tagline: string;
  cin: string;
  address: string;
  contactEmail: string;
  contactPhone: string;
  linkedinUrl: string;
  addressVerified: boolean;
  mapsEmbedUrl: string;
  // MOA Governance gates: unpublished / unverified until owner confirms
  hrVerticalApproved: boolean;
  showIndustries: boolean;
  showLeadership: boolean;
  retentionDays: number;
  grievanceOfficer: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  vertical: 'management' | 'hr';
  summary: string;
  status: 'draft' | 'published';
  order: number;
}

export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  status: 'draft' | 'published';
  order: number;
}

export interface JobPosting {
  id: string;
  slug: string;
  title: string;
  organisation: string;
  location: string;
  city: string;
  region: string;
  category: string;
  employmentType: 'Full-Time' | 'Part-Time' | 'Contract' | 'Internship';
  experience: string;
  salaryRange: string;
  vacancies: string;
  validThrough: string;
  summary: string;
  description: string;
  responsibilities: string[];
  skills: string[];
  qualifications: string[];
  status: 'draft' | 'published' | 'closed';
  emitJobSchema: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationRecord {
  id: string;
  jobId: string | null;
  jobTitle: string;
  applicationType: 'job' | 'general';
  fullName: string;
  email: string;
  phone: string;
  currentLocation: string;
  totalExperience: string;
  preferredRole: string;
  coverNote: string;
  resumeOriginalName: string;
  resumeStoredName: string;
  resumeMime: string;
  resumeSize: number;
  privacyConsent: boolean;
  status: ApplicationStatus;
  interviewDate?: string;
  interviewTime?: string;
  interviewMode?: InterviewMode | '';
  interviewLocation?: string;
  adminNotes?: string;
  updatedAt?: string;
  createdAt: string;
}

export interface EmployerEnquiry {
  id: string;
  companyName: string;
  contactPerson: string;
  businessEmail: string;
  phone: string;
  hiringRequirement: string;
  vacancies: string;
  message: string;
  privacyConsent: boolean;
  status: ApplicationStatus;
  interviewDate?: string;
  interviewTime?: string;
  interviewMode?: InterviewMode | '';
  interviewLocation?: string;
  adminNotes?: string;
  updatedAt?: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  privacyConsent: boolean;
  status: ApplicationStatus;
  interviewDate?: string;
  interviewTime?: string;
  interviewMode?: InterviewMode | '';
  interviewLocation?: string;
  adminNotes?: string;
  updatedAt?: string;
  createdAt: string;
}
