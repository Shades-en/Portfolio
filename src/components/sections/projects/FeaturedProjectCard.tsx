import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

import { linkFocusClassName } from '@/components/shared/ArrowLink';
import { BrowserFrame, DiagonalFade } from '@/components/shared/BrowserFrame';
import { TagList } from '@/components/shared/Tag';
import { githubRepoPath, type Project } from '@/lib/content';
import { cn } from '@/lib/utils';

export function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-sm border border-border/10 bg-card hover:-translate-y-0.5 active:translate-y-0',
        linkFocusClassName,
      )}
    >
      <div className="bg-background/60 p-6">
        <div className="relative">
          <BrowserFrame chrome="compact" host={githubRepoPath(project.github)}>
            <div className="relative aspect-video">
              <Image
                src={project.image}
                alt={`${project.title} — ${project.subtitle}`}
                fill
                sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </BrowserFrame>
          <DiagonalFade />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-6 md:p-7">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{project.status}</p>
        <h3 className="text-base font-medium tracking-tight text-foreground md:text-lg">
          {project.title}
          <span className="text-muted-foreground"> · {project.subtitle}</span>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <TagList items={project.technologies.slice(0, 4)} className="pt-3" />
        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-foreground">
          View code
          <ArrowUpRight className="size-4 transition-transform duration-300 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </a>
  );
}
