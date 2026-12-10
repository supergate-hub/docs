'use client';

import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from 'fumadocs-ui/components/ui/popover';
import { ThemeSwitch } from 'fumadocs-ui/layouts/shared/slots/theme-switch';
import { SunMoon } from 'lucide-react';
import { cn } from '@/lib/cn';

// A theme button that opens Fumadocs's light, dark, and system switch.
export function ThemeButton({ className }: { className?: string }) {
  return (
    <Popover>
      <PopoverTrigger
        aria-label="Theme"
        className={cn(
          buttonVariants({ variant: 'ghost', size: 'icon-sm' }),
          'text-fd-muted-foreground data-popup-open:bg-fd-accent data-popup-open:text-fd-accent-foreground',
          className,
        )}
      >
        <SunMoon />
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={8} className="w-auto min-w-0 p-1">
        <ThemeSwitch mode="light-dark-system" />
      </PopoverContent>
    </Popover>
  );
}
