import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';
import { getPublishedJobs } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const staticRoutes = [
    '',
    '/about-us',
    '/services',
    '/services/manpower-recruitment',
    '/services/placement-services',
    '/services/payroll-services',
    '/services/hr-recruitment-solutions',
    '/how-we-work',
    '/industries',
    '/for-employers',
    '/careers',
    '/submit-resume',
    '/contact-us',
    '/privacy-policy',
    '/terms-and-conditions',
  ];

  const jobs = await getPublishedJobs();

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1 : 0.7,
    })),
    ...jobs.map((job) => ({
      url: `${base}/careers/${job.slug}`,
      lastModified: job.updatedAt,
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })),
  ];
}
