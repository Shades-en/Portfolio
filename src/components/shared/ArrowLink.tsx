import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { cn } from '@/lib/utils';

interface ArrowLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

const isExternal = (href: string) => href.startsWith('http');

export const linkFocusClassName =
  'rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background';

export function externalLinkProps(href: string) {
  return isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

export function ArrowLink({ href, children, className }: ArrowLinkProps) {
  const Icon = isExternal(href) ? ArrowUpRight : ArrowRight;

  return (
    <a
      href={href}
      {...externalLinkProps(href)}
      className={cn(
        'group/link inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground active:opacity-70',
        linkFocusClassName,
        className,
      )}
    >
      {children}
      <Icon className="size-4 transition-transform duration-300 ease-spring group-hover/link:translate-x-0.5" />
    </a>
  );
}
