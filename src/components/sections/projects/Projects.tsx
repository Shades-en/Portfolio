import { Section, SectionIntro } from '@/components/shared/Section';
import { projects } from '@/lib/content';

import { ProjectGallery } from './ProjectGallery';

export function Projects() {
  return (
    <Section id="projects">
      <SectionIntro
        eyebrow="Projects"
        title="Things I've built"
        description="Research prototypes, open-source runtimes, and full-stack products, most of them built to answer a question I couldn't stop thinking about."
      />
      <ProjectGallery projects={projects} />
    </Section>
  );
}
