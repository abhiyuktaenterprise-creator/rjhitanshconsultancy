import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { buildOrganizationJsonLd, siteUrl } from '@/lib/seo';
import { getSettings } from '@/lib/store';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const base = siteUrl();
  return {
    metadataBase: new URL(base),
    title: {
      default: 'RJHITANSH Consultancies Private Limited — Building Better Businesses. Connecting the Right People.',
      template: '%s — RJHITANSH Consultancies Private Limited',
    },
    description:
      'Practical management consultancy and people-focused advisory solutions from RJHITANSH Consultancies Private Limited in Jaipur, Rajasthan.',
    icons: {
      icon: [
        { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/images/favicon-64.png', sizes: '64x64', type: 'image/png' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    },
    openGraph: {
      type: 'website',
      siteName: settings.companyName,
      title: 'RJHITANSH Consultancies Private Limited',
      description: settings.tagline,
      images: [{ url: '/images/hero-office.jpg', width: 1344, height: 756 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'RJHITANSH Consultancies Private Limited',
      description: settings.tagline,
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  const orgJsonLd = buildOrganizationJsonLd(settings);

  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <head>
        <style>{`:root{--font-heading:var(--font-manrope),-apple-system,BlinkMacSystemFont,sans-serif;--font-body:var(--font-inter),-apple-system,BlinkMacSystemFont,sans-serif;}`}</style>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader companyName={settings.companyName} cin={settings.cin} />
        <main id="main-content" role="main">
          {children}
        </main>
        <SiteFooter settings={settings} />
      </body>
    </html>
  );
}
