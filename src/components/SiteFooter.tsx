import Link from 'next/link';
import type { SiteSettings } from '@/lib/types';

export default function SiteFooter({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label={settings.companyName}>
              <picture>
                <source srcSet="/images/logo-header-light.webp" type="image/webp" />
                <img
                  src="/images/logo-header-light.png"
                  alt="RJHITANSH Consultancies Private Limited"
                  width={240}
                  height={44}
                  loading="lazy"
                />
              </picture>
            </Link>
            <p>
              Practical consultancy and people-focused solutions designed to support business
              growth and organisational success.
            </p>
            <div className="footer-cin">CIN: {settings.cin}</div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about-us">About Us</Link></li>
              <li><Link href="/industries">Industries</Link></li>
              <li><Link href="/for-employers">For Employers</Link></li>
              <li><Link href="/contact-us">Contact Us</Link></li>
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
