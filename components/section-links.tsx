'use client';

import Link from 'fumadocs-core/link';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { getSection, type Section } from '@/lib/product';

// The product docs, pricing, and legal pages are sections, switched here like tabs. The
// mobile navbar is narrow, so it uses the short titles.
const tabs: { title: string; short: string; url: string; section?: Section }[] = [
  { title: 'Explore docs', short: 'Docs', url: '/' },
  { title: 'Pricing', short: 'Pricing', url: '/pricing', section: 'pricing' },
  { title: 'Legal', short: 'Legal', url: '/legal', section: 'legal' },
];

/**
 * `navbar`: full-height tabs in the desktop navbar.
 * `compact`: small buttons in the mobile navbar.
 */
export function SectionLinks({
  variant = 'compact',
  className,
}: {
  variant?: 'navbar' | 'compact';
  className?: string;
}) {
  const current = getSection(usePathname());

  return (
    <nav
      aria-label="Sections"
      className={cn(
        'flex items-center',
        variant === 'navbar' ? 'h-full gap-6' : 'gap-1',
        className,
      )}
    >
      {tabs.map((tab) => {
        const active = tab.section === current;
        return (
          <Link
            key={tab.url}
            href={tab.url}
            aria-current={active ? 'page' : undefined}
            className={cn(
              variant === 'navbar'
                ? 'flex h-full items-center text-sm font-medium transition-colors hover:text-fd-foreground'
                : cn(buttonVariants({ variant: 'ghost' }), 'h-7.5 px-2'),
              active ? 'text-fd-foreground' : 'text-fd-muted-foreground',
              variant === 'compact' && active && 'font-medium',
            )}
          >
            {variant === 'navbar' ? tab.title : tab.short}
          </Link>
        );
      })}
    </nav>
  );
}
