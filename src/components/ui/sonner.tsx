'use client';

import { useTheme } from 'next-themes';
import { Toaster as Sonner } from 'sonner';

export function Toaster() {
  const { resolvedTheme } = useTheme();

  return (
    <Sonner
      theme={resolvedTheme === 'light' ? 'light' : 'dark'}
      toastOptions={{
        classNames: {
          toast: 'rounded-sm border border-border bg-card text-foreground shadow-glow-md',
          description: 'text-muted-foreground',
        },
      }}
    />
  );
}
