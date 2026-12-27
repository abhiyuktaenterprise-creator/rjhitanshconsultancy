import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'RJHITANSH Consultancies Private Limited',
    short_name: 'RJHITANSH',
    description:
      'Pan-India Manpower Recruitment, Placement Services, White-Collar & Blue-Collar Hiring, and Payroll Services.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8f3ee',
    theme_color: '#123b32',
    icons: [
      { src: '/images/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/images/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
