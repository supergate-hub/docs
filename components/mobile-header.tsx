'use client';

import { SidebarTrigger } from 'fumadocs-ui/components/sidebar/base';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { useSpaciousLayout } from 'fumadocs-ui/layouts/spacious';
import { SidebarIcon } from 'lucide-react';
import type { ComponentProps } from 'react';
import { SectionLinks } from '@/components/section-links';
import { cn } from '@/lib/cn';

// Spacious's mobile navbar (fumadocs-ui/layouts/spacious/slots/header) with the Docs and Legal
// links, which the page header shows on wider screens.
export function MobileHeader({ className, ...props }: ComponentProps<'header'>) {
  const { slots } = useSpaciousLayout();

  return (
    <header
      id="nd-subnav"
      className={cn(
        'sticky top-(--fd-banner-height,0px) z-30 [grid-area:header] flex items-center h-(--fd-header-height) ps-4 pe-2.5 bg-fd-card md:hidden',
        className,
      )}
      {...props}
    >
      <slots.navTitle className="inline-flex items-center gap-2.5 me-auto font-semibold" />
      <SectionLinks />
      {slots.searchTrigger && <slots.searchTrigger.sm hideIfDisabled className="p-2" />}
      <SidebarTrigger
        className={buttonVariants({ variant: 'ghost', size: 'icon-sm', className: 'p-2' })}
      >
        <SidebarIcon />
      </SidebarTrigger>
    </header>
  );
}
