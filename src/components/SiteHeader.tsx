'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusTrap } from '@/lib/use-focus-trap';

interface SiteHeaderProps {
  companyName: string;
  cin: string;
}

export default function SiteHeader({ companyName, cin }: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  useFocusTrap(drawerOpen, drawerPanelRef, closeDrawer);

  useEffect(() => {
    let active = true;
    const syncAuth = async () => {
      try {
        const res = await fetch('/api/admin/session', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as { authenticated?: boolean };
        if (active) setAdminAuthed(Boolean(data.authenticated));
      } catch {
        // Ignore transient network failures in header indicator
      }
    };
    syncAuth();
    window.addEventListener('rjh:auth-changed', syncAuth);
    return () => {
      active = false;
      window.removeEventListener('rjh:auth-changed', syncAuth);
    };
  }, [pathname]);

  async function handleHeaderLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      const res = await fetch('/api/admin/logout', { method: 'POST', cache: 'no-store' });
      if (res.ok) {
        setAdminAuthed(false);
        window.dispatchEvent(new CustomEvent('rjh:auth-changed'));
        window.location.replace('/');
      }
    } finally {
      setLoggingOut(false);
    }
  }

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
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <div className="utility-bar__meta">
            <span>Pan-India Services</span>
            <span>CIN: {cin}</span>
          </div>
          <div className="utility-bar__links">
            <Link href="/for-employers">For Employers</Link>
            <Link href="/submit-resume">Submit Resume</Link>
            {adminAuthed ? (
              <>
                <Link href="/admin" prefetch={false} className="utility-bar__admin">
                  Admin Dashboard
                </Link>
                <button
                  type="button"
                  className="utility-bar__logout"
                  onClick={handleHeaderLogout}
                  disabled={loggingOut}
                >
                  {loggingOut ? 'Logging out...' : 'Logout'}
                </button>
              </>
            ) : (
              <Link href="/admin" prefetch={false} className="utility-bar__admin">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Admin Login
              </Link>
            )}
          </div>
        </div>
      </div>

      <header
        className={`site-header${scrolled ? ' is-scrolled' : ''}`}
        role="banner"
      >
        <div className="container header-inner">
          <Link className="brand-logo" href="/" aria-label={companyName}>
            <picture>
              <source srcSet="/images/logo-header.webp" type="image/webp" />
              <img
                src="/images/logo-header.png"
                alt="RJHITANSH Consultancies Private Limited"
                width={260}
                height={48}
              />
            </picture>
          </Link>

          <nav className="primary-nav" aria-label="Primary navigation">
            <Link href="/" aria-current={isActive('/') ? 'page' : undefined}>Home</Link>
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
                  <strong>All Services</strong>
                  <span>Manpower recruitment, placement &amp; payroll</span>
                </Link>
                <Link href="/services/hr-recruitment-solutions#hiring-brief" role="menuitem">
                  <strong>Manpower Recruitment</strong>
                  <span>White-collar &amp; blue-collar hiring Pan India</span>
                </Link>
                <Link href="/services/hr-recruitment-solutions" role="menuitem">
                  <strong>Placement Services</strong>
                  <span>Job placement, screening &amp; career support</span>
                </Link>
                <Link href="/services#payroll" role="menuitem">
                  <strong>Payroll Services</strong>
                  <span>Structured salary-cycle administration</span>
                </Link>
              </div>
            </div>

            <Link href="/industries" aria-current={isActive('/industries') ? 'page' : undefined}>Industries</Link>
            <Link href="/careers" aria-current={isActive('/careers') ? 'page' : undefined}>Careers</Link>
            <Link href="/contact-us" aria-current={isActive('/contact-us') ? 'page' : undefined}>Contact</Link>
          </nav>

          <Link className="btn btn--primary btn--sm header-cta" href="/contact-us">
            Discuss a Need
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
        className={`mobile-drawer${drawerOpen ? ' is-open' : ''}`}
        id="mobile-drawer"
        aria-hidden={!drawerOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        onClick={(e) => {
          if (e.target === e.currentTarget) setDrawerOpen(false);
        }}
      >
        <div className="mobile-drawer__panel" ref={drawerPanelRef}>
          <div className="mobile-drawer__head">
            <img
              src="/images/logo-header.png"
              alt="RJHITANSH"
              width={190}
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
            <Link href="/">Home</Link>
            <Link href="/about-us">About Us</Link>
            <Link href="/services">Services</Link>
            <div className="mobile-drawer__sub">
              <Link href="/services/hr-recruitment-solutions#hiring-brief">Manpower Recruitment</Link>
              <Link href="/services/hr-recruitment-solutions">Placement Services</Link>
              <Link href="/services#payroll">Payroll Services</Link>
            </div>
            <Link href="/industries">Industries</Link>
            <Link href="/how-we-work">How We Work</Link>
            <Link href="/for-employers">For Employers</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/submit-resume">Submit Resume</Link>
            <Link href="/contact-us">Contact Us</Link>
          </nav>
          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link className="btn btn--primary" style={{ width: '100%' }} href="/contact-us">
              Get in Touch
            </Link>
            <Link className="btn btn--outline" style={{ width: '100%' }} href="/submit-resume">
              Submit Resume
            </Link>
            {adminAuthed ? (
              <>
                <Link className="btn btn--outline" style={{ width: '100%' }} href="/admin" prefetch={false}>
                  Admin Dashboard
                </Link>
                <button
                  type="button"
                  className="btn btn--outline"
                  style={{ width: '100%' }}
                  onClick={handleHeaderLogout}
                  disabled={loggingOut}
                >
                  {loggingOut ? 'Logging out...' : 'Logout'}
                </button>
              </>
            ) : (
              <Link className="btn btn--outline" style={{ width: '100%' }} href="/admin" prefetch={false}>
                Admin Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
