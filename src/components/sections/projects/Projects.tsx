import { Section } from '@/components/shared/Section';
import { projects } from '@/lib/content';

import { FeaturedProjectCard } from './FeaturedProjectCard';
import { ProjectList } from './ProjectList';

const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

export function Projects() {
  return (
    <Section id="projects" className="bg-background">
      <div className="max-w-4xl">
        <p className="mb-5 text-sm text-muted-foreground">Selected work</p>
        <h2 className="max-w-4xl text-4xl font-medium leading-none tracking-tighter text-foreground lg:text-5xl">
          Projects across agents, vision, and identity.
        </h2>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Research prototypes, open-source runtimes, and full-stack products, most of them built to
          answer a question I couldn&apos;t stop thinking about.
        </p>
      </div>

      <div className="mt-20 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {featured.map((project) => (
          <FeaturedProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-16">
        <ProjectList projects={others} />
      </div>
    </Section>
  );
}
