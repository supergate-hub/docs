'use client';

import Link from 'fumadocs-core/link';
import { SidebarTrigger } from 'fumadocs-ui/components/sidebar/base';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { useSpaciousLayout } from 'fumadocs-ui/layouts/spacious';
import { SidebarIcon } from 'lucide-react';
import type { ComponentProps } from 'react';
import { SupercloudLogo } from '@/components/logo';
import { SectionLinks } from '@/components/section-links';
import { cn } from '@/lib/cn';

// Spacious's mobile navbar (fumadocs-ui/layouts/spacious/slots/header) with the section tabs,
// which the navbar shows on wider screens. The logo is 16px high, as on supergate.cloud's mobile
// navbar, so the tabs fit on a 375px screen.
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
      <Link href="/" aria-label="Supergate Docs home" className="me-auto">
        <SupercloudLogo className="h-4 w-auto text-black dark:text-white" />
      </Link>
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
