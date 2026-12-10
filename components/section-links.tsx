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

export function SectionLinks({ className }: { className?: string }) {
  const inLegal = isLegalPath(usePathname());

  return (
    <nav aria-label="Sections" className={cn('flex items-center gap-1', className)}>
      {sections.map((section) => {
        const active = section.legal === inLegal;
        return (
          <Link
            key={section.url}
            href={section.url}
            aria-current={active ? 'page' : undefined}
            className={cn(
              buttonVariants({ variant: 'ghost' }),
              'h-7.5 px-2',
              active ? 'font-medium text-fd-foreground' : 'text-fd-muted-foreground',
            )}
          >
            {section.title}
          </Link>
        );
      })}
    </nav>
  );
}
