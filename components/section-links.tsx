'use client';

import Link from 'fumadocs-core/link';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { isLegalPath } from '@/lib/product';

// The docs and the legal pages are two sections, switched here like tabs.
const sections = [
  { title: 'Docs', url: '/', legal: false },
  { title: 'Legal', url: '/legal', legal: true },
];

/**
 * `navbar`: full-height tabs in the desktop navbar, like VESSL's docs.
 * `compact`: small buttons in the mobile navbar.
 */
export function SectionLinks({
  variant = 'compact',
  className,
}: {
  variant?: 'navbar' | 'compact';
  className?: string;
}) {
  const inLegal = isLegalPath(usePathname());

  return (
    <nav
      aria-label="Sections"
      className={cn(
        'flex items-center',
        variant === 'navbar' ? 'h-full gap-6' : 'gap-1',
        className,
      )}
    >
      {sections.map((section) => {
        const active = section.legal === inLegal;
        return (
          <Link
            key={section.url}
            href={section.url}
            aria-current={active ? 'page' : undefined}
            className={cn(
              variant === 'navbar'
                ? 'flex h-full items-center text-sm font-medium transition-colors hover:text-fd-foreground'
                : cn(buttonVariants({ variant: 'ghost' }), 'h-7.5 px-2'),
              active ? 'text-fd-foreground' : 'text-fd-muted-foreground',
              variant === 'compact' && active && 'font-medium',
            )}
          >
            {section.title}
          </Link>
        );
      })}
    </nav>
  );
}
