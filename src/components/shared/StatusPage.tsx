import type { ReactNode } from 'react';

import { Eyebrow } from './Section';

interface StatusPageProps {
  eyebrow: string;
  title: string;
  description: string;
  actions: ReactNode;
}

export function StatusPage({ eyebrow, title, description, actions }: StatusPageProps) {
  return (
    <main className="flex min-h-screen items-center">
      <div className="mx-auto w-full max-w-7xl px-6">
        <Eyebrow className="mb-4">{eyebrow}</Eyebrow>
        <h1 className="max-w-3xl text-5xl font-medium leading-none tracking-tighter text-foreground md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">{description}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
      </div>
    </main>
  );
}
