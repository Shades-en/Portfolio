import { Section } from '@/components/shared/Section';
import { skillGroups } from '@/lib/content';

const shortExperience = (experience: string) =>
  experience.replace(/\+ years?/, 'y+').replace('Project-based', 'Projects');

export function Skills() {
  return (
    <Section id="skills">
      <div className="mb-16 max-w-2xl">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Skills
        </p>
        <h2 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl">
          The stack behind the work
        </h2>
      </div>

      <div className="grid gap-px overflow-hidden rounded-sm border border-border/50 bg-background sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ title, skills }, index) => (
          <div key={title} className="flex flex-col gap-4 bg-card p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium tabular-nums text-muted-foreground/70">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {title}
              </h3>
            </div>
            <ul className="space-y-2">
              {skills.map((skill) => (
                <li
                  key={skill.name}
                  title={skill.context}
                  className="flex items-baseline justify-between gap-4 text-sm"
                >
                  <span className="text-foreground">{skill.name}</span>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {shortExperience(skill.experience)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
