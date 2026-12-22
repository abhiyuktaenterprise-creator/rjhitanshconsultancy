'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

interface SiteHeaderProps {
  companyName: string;
  cin: string;
}

export default function SiteHeader({ companyName, cin }: SiteHeaderProps) {
  const pathname = usePathname();
  const isV2 = pathname === '/version-2';
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        if (drawerOpen) {
          setDrawerOpen(false);
          toggleBtnRef.current?.focus();
        }
      }
    };
    document.addEventListener('click', onClickOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClickOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    if (drawerOpen) closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    setDrawerOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div className="utility-bar" style={isV2 ? { background: '#001b38', borderBottomColor: 'rgba(242, 184, 53, 0.25)' } : undefined}>
        <div className="container utility-bar__inner">
          <div className="utility-bar__meta">
            <span>Jaipur, Rajasthan</span>
            <span>CIN: {cin}</span>
          </div>
          <div className="utility-bar__links">
            <Link href="/for-employers">For Employers</Link>
            <Link href="/submit-resume">Submit Resume</Link>
          </div>
        </div>
      </div>

      <header
        className={`site-header${scrolled ? ' is-scrolled' : ''}${isV2 ? ' site-header--v2' : ''}`}
        role="banner"
      >
        <div className="container header-inner">
          <Link className="brand-logo" href={isV2 ? '/version-2' : '/'} aria-label={companyName}>
            <picture>
              <source
                srcSet={isV2 ? '/images/logo-v2-header.webp' : '/images/logo-header.webp'}
                type="image/webp"
              />
              <img
                src={isV2 ? '/images/logo-v2-header.png' : '/images/logo-header.png'}
                alt="RJHITANSH Consultancies Private Limited"
                width={isV2 ? 266 : 260}
                height={48}
              />
            </picture>
          </Link>

          <nav className="primary-nav" aria-label="Primary navigation">
            <Link href={isV2 ? '/version-2' : '/'} aria-current={(isV2 ? pathname === '/version-2' : isActive('/')) ? 'page' : undefined}>Home</Link>
            <Link href="/about-us" aria-current={isActive('/about-us') ? 'page' : undefined}>About Us</Link>

            <div className={`nav-dropdown${dropdownOpen ? ' is-open' : ''}`} ref={dropdownRef}>
              <button
                type="button"
                className="nav-dropdown-trigger"
                aria-expanded={dropdownOpen}
                aria-controls="services-submenu"
                onClick={() => setDropdownOpen((o) => !o)}
              >
                Services
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <div className="nav-dropdown-menu" id="services-submenu" role="menu">
                <Link href="/services" role="menuitem">
                  <strong>All HR &amp; Hiring Services</strong>
                  <span>Placement, talent solutions &amp; payroll</span>
                </Link>
                <Link href="/services/hr-recruitment-solutions" role="menuitem">
                  <strong>Recruitment &amp; Placement</strong>
                  <span>Blue-collar, white-collar &amp; permanent hiring</span>
                </Link>
                <Link href="/services#payroll" role="menuitem">
                  <strong>Payroll Management</strong>
                  <span>Structured salary-cycle administration</span>
                </Link>
              </div>
            </div>

            <Link href="/industries" aria-current={isActive('/industries') ? 'page' : undefined}>Industries</Link>
            <Link href="/careers" aria-current={isActive('/careers') ? 'page' : undefined}>Careers</Link>
            <Link href="/contact-us" aria-current={isActive('/contact-us') ? 'page' : undefined}>Contact</Link>
          </nav>

          <Link
            className="btn btn--primary btn--sm header-cta"
            href="/contact-us"
            style={isV2 ? { background: '#002c5a', borderColor: '#002c5a', borderRadius: 8 } : undefined}
          >
            {isV2 ? 'Talk to Our Team' : 'Discuss a Need'}
          </Link>

          <button
            ref={toggleBtnRef}
            type="button"
            className="mobile-menu-toggle"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      <div
        className={`mobile-drawer${drawerOpen ? ' is-open' : ''}${isV2 ? ' mobile-drawer--v2' : ''}`}
        id="mobile-drawer"
        aria-hidden={!drawerOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        onClick={(e) => {
          if (e.target === e.currentTarget) setDrawerOpen(false);
        }}
      >
        <div className="mobile-drawer__panel">
          <div className="mobile-drawer__head">
            <img
              src={isV2 ? '/images/logo-v2-header.png' : '/images/logo-header.png'}
              alt="RJHITANSH"
              width={isV2 ? 199 : 190}
              height={36}
            />
            <button
              ref={closeBtnRef}
              type="button"
              className="mobile-menu-toggle mobile-drawer__close"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="mobile-drawer__links">
            <Link href={isV2 ? '/version-2' : '/'}>Home</Link>
            <Link href="/about-us">About Us</Link>
            <Link href="/services">Services</Link>
            <div className="mobile-drawer__sub">
              <Link href="/services/hr-recruitment-solutions">Job Placement &amp; Recruitment</Link>
              <Link href="/services#payroll">Payroll Management</Link>
            </div>
            <Link href="/industries">Industries</Link>
            <Link href="/how-we-work">How We Work</Link>
            <Link href="/for-employers">For Employers</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/submit-resume">Submit Resume</Link>
            <Link href="/contact-us">Contact Us</Link>
          </nav>
          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link
              className="btn btn--primary"
              style={isV2 ? { width: '100%', background: '#002c5a', borderColor: '#002c5a', borderRadius: 8 } : { width: '100%' }}
              href="/contact-us"
            >
              Get in Touch
            </Link>
            <Link className="btn btn--outline" style={{ width: '100%' }} href="/submit-resume">
              Submit Resume
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
