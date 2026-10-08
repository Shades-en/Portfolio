import Image from 'next/image';

import { Section, SectionIntro } from '@/components/shared/Section';
import { TagList } from '@/components/shared/Tag';
import { experience, type Role } from '@/lib/content';

function RoleRow({ role }: { role: Role }) {
  return (
    <article className="grid gap-6 border-t border-border/40 py-10 md:grid-cols-12 md:gap-8 md:py-12">
      <div className="flex items-start gap-4 md:col-span-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-sm border border-border/40 bg-white p-1.5">
          <Image src={role.logo} alt={`${role.company} logo`} width={40} height={40} className="size-full object-contain" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">{role.company}</p>
          <p className="text-sm text-muted-foreground">{role.location}</p>
          <p className="pt-2 text-xs uppercase tracking-widest text-muted-foreground">{role.duration}</p>
        </div>
      </div>

      <div className="md:col-span-8">
        <h3 className="text-xl font-medium tracking-tight text-foreground md:text-2xl">{role.title}</h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
          {role.description}
        </p>
        <ul className="mt-6 space-y-3">
          {role.achievements.map((achievement) => (
            <li key={achievement} className="flex gap-4 text-sm leading-relaxed text-muted-foreground">
              <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-foreground/40" />
              {achievement}
            </li>
          ))}
        </ul>
        <TagList items={role.technologies} className="mt-8" />
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <Section id="experience">
      <SectionIntro
        eyebrow="Experience"
        title="From screening prototypes to production agents."
        description="Four roles across retail, enterprise tooling, and hiring, each one closer to the systems that run AI in production."
      />
      <div className="mt-16">
        {experience.map((role) => (
          <RoleRow key={role.id} role={role} />
        ))}
      </div>
    </Section>
  );
}
