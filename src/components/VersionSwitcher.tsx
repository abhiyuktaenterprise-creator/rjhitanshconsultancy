'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function VersionSwitcher() {
  const pathname = usePathname();
  if (pathname !== '/' && pathname !== '/version-2') return null;

  const isV2 = pathname === '/version-2';

  return (
    <nav
      className={`version-switcher${isV2 ? ' version-switcher--v2' : ''}`}
      aria-label="Switch website design version"
    >
      <Link
        href="/"
        className={`version-switcher__opt${!isV2 ? ' is-active' : ''}`}
        aria-current={!isV2 ? 'page' : undefined}
      >
        Option 1
      </Link>
      <Link
        href="/version-2"
        className={`version-switcher__opt${isV2 ? ' is-active' : ''}`}
        aria-current={isV2 ? 'page' : undefined}
      >
        Option 2
      </Link>
    </nav>
  );
}
