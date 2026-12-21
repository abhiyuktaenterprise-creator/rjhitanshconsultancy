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
      className="site-footer"
      role="contentinfo"
      style={isV2 ? { background: '#012418', borderTopColor: '#d7ad5e' } : undefined}
    >
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={isV2 ? '/version-2' : '/'} aria-label={settings.companyName}>
              <picture>
                <source
                  srcSet={isV2 ? '/images/logo-light.webp' : '/images/logo-header-light.webp'}
                  type="image/webp"
                />
                <img
                  src={isV2 ? '/images/logo-light.png' : '/images/logo-header-light.png'}
                  alt="RJHITANSH Consultancies Private Limited"
                  width={isV2 ? 180 : 240}
                  height={isV2 ? 90 : 44}
                  style={isV2 ? { height: 76, width: 'auto' } : undefined}
                  loading="lazy"
                />
              </picture>
            </Link>
            <p>
              RJHITANSH Consultancies Private Limited focuses on management consultancy and
              people-focused advisory supporting clearer business priorities and decisions.
            </p>
            <div style={{ marginTop: 18 }}>
              <Link
                className="btn btn--gold btn--sm"
                href="/contact-us"
                style={isV2 ? { background: '#d7ad5e', borderColor: '#d7ad5e', color: '#012418', borderRadius: 3 } : undefined}
              >
                Discuss a Business Need
              </Link>
            </div>
            <div className="footer-cin" style={isV2 ? { borderColor: 'rgba(215, 173, 94, 0.4)', color: '#d7ad5e' } : undefined}>
              CIN: {settings.cin}
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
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
              <li><Link href="/services/management-consultancy">Management Consultancy</Link></li>
              <li><Link href="/services/hr-recruitment-solutions">HR &amp; Recruitment Solutions</Link></li>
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
