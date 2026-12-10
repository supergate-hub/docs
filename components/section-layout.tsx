'use client';

import { type DocsLayoutProps, DocsLayout as Layout } from 'fumadocs-ui/layouts/spacious';
import { usePathname } from 'next/navigation';
import { getSection } from '@/lib/product';

// Pricing and Legal pages show only their own sidebar, without the product dropdown.
export function SectionLayout({ tabs, ...props }: DocsLayoutProps) {
  const pathname = usePathname();

  return <Layout {...props} tabs={getSection(pathname) ? false : tabs} />;
}
