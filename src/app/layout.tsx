import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Manrope } from 'next/font/google';
import BackToTop from '@/components/BackToTop';
import ScrollProgress from '@/components/ScrollProgress';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import VersionSwitcher from '@/components/VersionSwitcher';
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

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const base = siteUrl();
  return {
    metadataBase: new URL(base),
    title: {
      default: 'RJHITANSH | Job Placement, HR Consultancy & Payroll Solutions',
      template: '%s | RJHITANSH',
    },
    description:
      'RJHITANSH Consultancies Private Limited — Job Placement, HR Consultancy, Talent Solutions, Blue-Collar, White-Collar & Permanent Hiring, and Payroll Management in Jaipur, Rajasthan.',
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
      images: [{ url: '/images/hero-consulting-team.jpg', width: 1152, height: 864 }],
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
    <html lang="en" className={`${manrope.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <style>{`:root{--font-heading:var(--font-manrope),-apple-system,BlinkMacSystemFont,sans-serif;--font-body:var(--font-inter),-apple-system,BlinkMacSystemFont,sans-serif;--font-mono:var(--font-jetbrains-mono),ui-monospace,SFMono-Regular,monospace;}`}</style>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <ScrollProgress />
        <SiteHeader companyName={settings.companyName} cin={settings.cin} />
        <main id="main-content" role="main">
          {children}
        </main>
        <SiteFooter settings={settings} />
        <VersionSwitcher />
        <BackToTop />
      </body>
    </html>
  );
}
