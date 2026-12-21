import Link from 'next/link';
import { siteUrl } from '@/lib/seo';

interface Crumb {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ current, trail = [] }: { current: string; trail?: Crumb[] }) {
  const base = siteUrl();
  const items: Crumb[] = [{ label: 'Home', href: '/' }, ...trail, { label: current }];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: `${base}${item.href}` } : {}),
    })),
  };

  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        {items.map((item, idx) => (
          <span key={`${item.label}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            {idx > 0 && <span className="breadcrumbs__sep" aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
