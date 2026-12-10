import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { SupercloudLogo } from '@/components/logo';
import { gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // The supercloud lockup from the supergate.cloud navbar, at the same 16px height: black
      // there, white in dark mode.
      title: <SupercloudLogo className="h-4 w-auto text-black dark:text-white" />,
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
