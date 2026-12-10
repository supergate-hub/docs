'use client';

import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { useSpaciousLayout } from 'fumadocs-ui/layouts/spacious';
import { MessageCircle } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

// The top right of the page panel. The section tabs, GitHub, and the theme button live in the
// navbar (components/top-navbar.tsx), so only the Ask AI button is left here, when it is on.
export function HeaderActions({ className, ...props }: ComponentProps<'div'>) {
  const {
    props: { aiChat },
  } = useSpaciousLayout();
  if (!aiChat || aiChat.open) return null;

  return (
    <div
      className={cn('flex items-center gap-1 rounded-lg bg-fd-background', className)}
      {...props}
    >
      <button
        type="button"
        className={cn(
          buttonVariants({ variant: 'ghost' }),
          'h-7.5 gap-1.5 px-2 text-fd-muted-foreground',
        )}
        onClick={() => aiChat.onOpenChange(true)}
      >
        <MessageCircle className="size-4" />
        Ask AI
      </button>
    </div>
  );
}
