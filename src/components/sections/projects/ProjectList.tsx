import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

import { formatList, type Project } from '@/lib/content';

function ProjectRow({ project }: { project: Project }) {
  return (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 px-0 py-4 outline-none hover:bg-foreground/[0.04] focus-visible:bg-foreground/[0.06] active:bg-foreground/[0.08] md:grid-cols-12 md:px-7 md:py-3"
    >
      <div className="relative size-12 overflow-hidden rounded-sm border border-border/40 md:col-span-1">
        <Image src={project.image} alt="" fill sizes="48px" className="object-cover" />
      </div>
      <div className="min-w-0 md:col-span-4">
        <p className="text-sm text-foreground">{project.title}</p>
        <p className="truncate text-sm text-muted-foreground">{project.subtitle}</p>
      </div>
      <p className="hidden text-sm text-muted-foreground md:col-span-4 md:block">
        {formatList(project.categories)}
      </p>
      <p className="hidden text-sm text-muted-foreground md:col-span-2 md:block">{project.status}</p>
      <span className="inline-flex items-center justify-end gap-2 text-sm font-medium text-foreground md:col-span-1">
        <span className="hidden md:inline">Code</span>
        <ArrowUpRight className="size-4 transition-transform duration-300 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}

export function ProjectList({ projects }: { projects: readonly Project[] }) {
  return (
    <div className="md:rounded-sm md:bg-card/35 md:dark:bg-card">
      <p className="py-1 text-xs font-medium uppercase tracking-widest text-muted-foreground md:border-b md:border-border/35 md:bg-background/25 md:px-7 md:py-4 md:text-sm md:text-foreground/90">
        More projects
      </p>
      <div className="divide-y divide-border/30 md:divide-y-0">
        {projects.map((project) => (
          <ProjectRow key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
