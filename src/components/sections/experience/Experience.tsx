import { Section, SectionIntro } from '@/components/shared/Section';
import { experience } from '@/lib/content';

import { RoleTimeline } from './RoleTimeline';

const chronological = [...experience].reverse();

export function Experience() {
  return (
    <Section id="experience">
      <SectionIntro
        eyebrow="Experience"
        title="Where I've worked"
        description="Four roles across hiring, enterprise tooling, and retail, each one a step closer to running AI in production."
      />
      <RoleTimeline roles={chronological} />
    </Section>
  );
}
