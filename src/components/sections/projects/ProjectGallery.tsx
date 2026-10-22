'use client';

import { useState } from 'react';

import { projectFilters, type Project, type ProjectFilter } from '@/lib/content';
import { cn } from '@/lib/utils';

import { FeaturedProjectCard } from './FeaturedProjectCard';
import { ProjectList } from './ProjectList';

function matches(project: Project, filter: ProjectFilter) {
  return filter.category === null || project.categories.includes(filter.category);
}

export function ProjectGallery({ projects }: { projects: readonly Project[] }) {
  const [filter, setFilter] = useState<ProjectFilter>(projectFilters[0]);
  const visible = projects.filter((project) => matches(project, filter));
  const featured = visible.filter((project) => project.featured);
  const others = visible.filter((project) => !project.featured);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mt-12 flex flex-wrap gap-2">
        {projectFilters.map((option) => {
          const isActive = option.label === filter.label;
          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => setFilter(option)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40 active:scale-95',
                isActive
                  ? 'border-accent/60 bg-accent/10 text-foreground'
                  : 'border-border/60 text-muted-foreground hover:border-foreground/30 hover:text-foreground',
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div key={filter.label} className="swap-in">
        {featured.length > 0 && (
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((project) => (
              <FeaturedProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
        {others.length > 0 && (
          <div className="mt-10">
            <ProjectList projects={others} />
          </div>
        )}
      </div>
    </>
  );
}
