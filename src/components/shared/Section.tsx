import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export function Section({ id, children, className, containerClassName }: SectionProps) {
  return (
    <section id={id} className={cn('border-t border-border/40 py-24 md:py-32', className)}>
      <div className={cn('mx-auto max-w-7xl px-6', containerClassName)}>{children}</div>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('text-xs font-medium uppercase tracking-widest text-accent', className)}>
      {children}
    </p>
  );
}

interface SectionIntroProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}

export function SectionIntro({ eyebrow, title, description }: SectionIntroProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-4xl font-medium leading-none tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
