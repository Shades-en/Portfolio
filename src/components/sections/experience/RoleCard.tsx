import Image from 'next/image';
import { MapPin } from 'lucide-react';

import { TagList } from '@/components/shared/Tag';
import type { Role } from '@/lib/content';

export function RoleCard({ role }: { role: Role }) {
  return (
    <article className="grid overflow-hidden rounded-lg border border-border/40 bg-card lg:grid-cols-12">
      <div className="p-6 md:p-8 lg:col-span-7">
        <div className="flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-sm border border-border/40 bg-white p-2">
            <Image src={role.logo} alt={`${role.company} logo`} width={48} height={48} className="size-full object-contain" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-widest text-accent">{role.duration}</p>
            <h3 className="text-xl font-medium tracking-tight text-foreground md:text-2xl">{role.title}</h3>
            <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
              {role.company}
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" aria-hidden />
                {role.location}
              </span>
            </p>
          </div>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">{role.description}</p>
        <TagList items={role.technologies} className="mt-6" />
      </div>

      <div className="border-t border-border/40 bg-background/40 p-6 md:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
        <p className="mb-5 text-xs font-medium uppercase tracking-widest text-muted-foreground">Key impact</p>
        <ul className="space-y-4">
          {role.achievements.map((achievement) => (
            <li key={achievement} className="flex gap-4 text-sm leading-relaxed text-muted-foreground">
              <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
              {achievement}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
