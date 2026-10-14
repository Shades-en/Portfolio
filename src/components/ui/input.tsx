import * as React from 'react';

import { cn } from '@/lib/utils';

export const fieldClassName =
  'w-full rounded-sm border border-border/35 bg-background/75 px-3.5 text-sm text-foreground outline-none placeholder:text-muted-foreground/55 focus:border-foreground/25 focus:bg-background focus:ring-1 focus:ring-foreground/20 disabled:opacity-50 md:text-base';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn(fieldClassName, 'h-11 md:h-12', className)} {...props} />
  ),
);
Input.displayName = 'Input';

export { Input };
