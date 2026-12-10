'use client';

import Link from 'fumadocs-core/link';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { resolveLinkItems } from 'fumadocs-ui/layouts/shared';
import { SupercloudLogo } from '@/components/logo';
import { SectionLinks } from '@/components/section-links';
import { ThemeButton } from '@/components/theme-button';
import { cn } from '@/lib/cn';
import { gitConfig } from '@/lib/shared';

const github = resolveLinkItems({
  githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
}).find((item) => item.type === 'icon');

// Full-width navbar above the sidebar and the page panel on wider screens, laid out like
// VESSL's docs: the logo on the left, then the section tabs, then the site actions. Its height
// is --fd-banner-height in app/global.css, which the Spacious layout sizes itself below.
export function TopNavbar() {
  return (
    <header className="flex h-(--fd-banner-height) items-center gap-6 bg-fd-card ps-7 pe-4 max-md:hidden">
      <Link href="/" aria-label="Supergate Docs home" className="me-auto">
        <SupercloudLogo className="h-6 w-auto text-black dark:text-white" />
      </Link>
      <SectionLinks variant="navbar" />
      <div className="flex items-center gap-1">
        {github?.type === 'icon' && (
          <Link
            href={github.url}
            external
            aria-label={github.label}
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'icon-sm' }),
              'text-fd-muted-foreground',
            )}
          >
            {github.icon}
          </Link>
        )}
        <ThemeButton />
      </div>
      <div className="flex items-center gap-3">
        <a
          href="https://supergate.cloud/contact"
          className="rounded-lg border bg-fd-background px-2.5 py-1.5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
        >
          Contact
        </a>
        <a
          href="https://hub.supergate.cloud"
          className="rounded-lg bg-brand px-2.5 py-1.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Get Started
        </a>
      </div>
    </header>
  );
}
