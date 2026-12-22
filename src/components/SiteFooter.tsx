'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { SiteSettings } from '@/lib/types';

export default function SiteFooter({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const isV2 = pathname === '/version-2';
  const year = new Date().getFullYear();

  return (
    <footer
      className={`site-footer${isV2 ? ' site-footer--v2' : ''}`}
      role="contentinfo"
      style={isV2 ? { background: '#001b38', borderTopColor: '#f2b835' } : undefined}
    >
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={isV2 ? '/version-2' : '/'} aria-label={settings.companyName}>
              <picture>
                <source
                  srcSet={isV2 ? '/images/logo-v2-header-light.webp' : '/images/logo-header-light.webp'}
                  type="image/webp"
                />
                <img
                  src={isV2 ? '/images/logo-v2-header-light.png' : '/images/logo-header-light.png'}
                  alt="RJHITANSH Consultancies Private Limited"
                  width={240}
                  height={44}
                  loading="lazy"
                />
              </picture>
            </Link>
            <p>
              RJHITANSH Consultancies Private Limited is a Jaipur-based HR consultancy specialising
              in job placement, talent solutions, blue-collar, white-collar &amp; permanent hiring,
              and payroll management.
            </p>
            <div style={{ marginTop: 18 }}>
              <Link
                className="btn btn--gold btn--sm"
                href="/for-employers"
                style={isV2 ? { background: '#f2b835', borderColor: '#f2b835', color: '#001b38', borderRadius: 8 } : undefined}
              >
                Share a Hiring Brief
              </Link>
            </div>
            <div className="footer-cin" style={isV2 ? { borderColor: 'rgba(242, 184, 53, 0.4)', color: '#f2b835' } : undefined}>
              CIN: {settings.cin}
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href={isV2 ? '/version-2' : '/'}>Home</Link></li>
              <li><Link href="/about-us">About</Link></li>
              <li><Link href="/services">Our Services</Link></li>
              <li><Link href="/how-we-work">How We Work</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/contact-us">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services &amp; Careers</h4>
            <ul>
              <li><Link href="/services/hr-recruitment-solutions">Job Placement &amp; HR</Link></li>
              <li><Link href="/services#hiring">Blue &amp; White-Collar Hiring</Link></li>
              <li><Link href="/services#payroll">Payroll Management</Link></li>
              <li><Link href="/industries">Industries</Link></li>
              <li><Link href="/careers">Current Opportunities</Link></li>
              <li><Link href="/submit-resume">Submit Resume</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Registered Office</h4>
            <p>{settings.address}</p>
            {settings.contactEmail && (
              <p>
                <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
              </p>
            )}
            {settings.contactPhone && (
              <p>
                <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}>
                  {settings.contactPhone}
                </a>
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} {settings.companyName}. All rights reserved.
          </span>
          <div className="footer-bottom__links">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
