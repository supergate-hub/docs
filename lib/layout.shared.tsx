import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { SupercloudLogo } from '@/components/logo';
import { gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // The supercloud lockup from the supergate.cloud navbar, 24px high (140px wide, about the
      // width of the Supergate logo it replaces): black, white in dark mode.
      title: <SupercloudLogo className="h-6 w-auto text-black dark:text-white" />,
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
