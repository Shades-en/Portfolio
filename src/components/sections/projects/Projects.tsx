import { Section, SectionIntro } from '@/components/shared/Section';
import { projects } from '@/lib/content';

import { FeaturedProjectCard } from './FeaturedProjectCard';
import { ProjectList } from './ProjectList';

const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

export function Projects() {
  return (
    <Section id="projects">
      <SectionIntro
        eyebrow="Projects"
        title="Things I've built"
        description="Research prototypes, open-source runtimes, and full-stack products, most of them built to answer a question I couldn't stop thinking about."
      />

      <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {featured.map((project) => (
          <FeaturedProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-10">
        <ProjectList projects={others} />
      </div>
    </Section>
  );
}
