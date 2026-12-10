'use client';

import { type DocsLayoutProps, DocsLayout as Layout } from 'fumadocs-ui/layouts/spacious';
import { usePathname } from 'next/navigation';
import { isLegalPath } from '@/lib/product';

// Legal pages show only their own sidebar, without the product dropdown.
export function SectionLayout({ tabs, ...props }: DocsLayoutProps) {
  const pathname = usePathname();

  return <Layout {...props} tabs={isLegalPath(pathname) ? false : tabs} />;
}
