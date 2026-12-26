import type { JobPosting, SiteSettings } from './types';

export function siteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
    'http://localhost:3000';
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return normalized.replace(/\/+$/, '');
}

export function buildOrganizationJsonLd(settings: SiteSettings) {
  const base = siteUrl();
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.companyName,
    alternateName: settings.brandShort,
    url: base,
    logo: `${base}/images/logo-full.png`,
    description: settings.tagline,
    identifier: {
      '@type': 'PropertyValue',
      name: 'CIN',
      value: settings.cin,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shyam Greens Baksawala, PN 161 A, Vatika Road Shri, Sanganer Bazar',
      addressLocality: 'Jaipur',
      addressRegion: 'Rajasthan',
      postalCode: '302029',
      addressCountry: 'IN',
    },
  };
  if (settings.contactEmail) data.email = settings.contactEmail;
  if (settings.contactPhone) data.telephone = settings.contactPhone;
  if (settings.linkedinUrl) data.sameAs = [settings.linkedinUrl];
  return data;
}

export function buildJobPostingJsonLd(job: JobPosting, settings: SiteSettings) {
  if (job.status !== 'published' || !job.emitJobSchema) return null;
  if (job.validThrough && new Date(`${job.validThrough}T23:59:59+05:30`).getTime() < Date.now()) {
    return null;
  }
  const base = siteUrl();
  const empMap: Record<JobPosting['employmentType'], string> = {
    'Full-Time': 'FULL_TIME',
    'Part-Time': 'PART_TIME',
    Contract: 'CONTRACTOR',
    Internship: 'INTERN',
  };
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    datePosted: job.createdAt,
    employmentType: empMap[job.employmentType],
    hiringOrganization: {
      '@type': 'Organization',
      name: job.organisation || settings.companyName,
      sameAs: base,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        ...(job.city ? { addressLocality: job.city } : {}),
        ...(job.region ? { addressRegion: job.region } : {}),
        addressCountry: 'IN',
      },
    },
  };
  if (job.validThrough) {
    schema.validThrough = `${job.validThrough}T23:59:59+05:30`;
  }
  return schema;
}
