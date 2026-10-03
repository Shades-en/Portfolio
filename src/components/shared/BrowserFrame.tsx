import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type Chrome = 'default' | 'compact';

const chromeStyles: Record<Chrome, { bar: string; dot: string; url: string }> = {
  default: {
    bar: 'gap-1.5 px-4 py-1',
    dot: 'size-2',
    url: 'px-8 py-0.5 text-xs',
  },
  compact: {
    bar: 'gap-1 px-2 py-1',
    dot: 'size-1.5',
    url: 'max-w-48 truncate px-3 text-[0.625rem] leading-4',
  },
};

const TRAFFIC_LIGHTS = ['bg-[#ff5f57]', 'bg-[#febc2e]', 'bg-[#28c840]'];

interface BrowserFrameProps {
  host: string;
  children: ReactNode;
  chrome?: Chrome;
  className?: string;
}

export function BrowserFrame({ host, children, chrome = 'default', className }: BrowserFrameProps) {
  const styles = chromeStyles[chrome];

  return (
    <div
      className={cn('overflow-hidden rounded-sm border border-border/40 shadow-frame', className)}
    >
      <div className={cn('flex items-center border-b border-border/40 bg-card', styles.bar)}>
        <div className="flex gap-1">
          {TRAFFIC_LIGHTS.map((color) => (
            <span key={color} aria-hidden className={cn('rounded-full', color, styles.dot)} />
          ))}
        </div>
        <div className="flex flex-1 justify-center">
          <span
            className={cn(
              'rounded-sm border border-border/30 bg-background/50 text-muted-foreground',
              styles.url,
            )}
          >
            {host}
          </span>
        </div>
      </div>
      {children}
    </div>
  );
}

export function DiagonalFade({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 z-10 rounded-sm bg-gradient-to-tl from-white/60 via-white/20 via-30% to-transparent to-60% dark:from-black/80 dark:via-black/30',
        className,
      )}
    />
  );
}
