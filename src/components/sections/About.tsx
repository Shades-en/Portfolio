import { GraduationCap, Users } from 'lucide-react';

import { Eyebrow, Section } from '@/components/shared/Section';
import { TagList } from '@/components/shared/Tag';
import { education, profile } from '@/lib/content';

const [leadParagraph, ...storyParagraphs] = profile.story;

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-4">
          <Eyebrow className="text-muted-foreground">About</Eyebrow>
          <h2 className="max-w-xl text-5xl font-medium leading-none tracking-tighter text-foreground md:text-7xl">
            Powerful technology, built with purpose.
          </h2>
        </div>
        <div className="space-y-5 lg:pt-8">
          <p className="text-base font-light leading-8 text-foreground md:text-lg">{leadParagraph}</p>
          {storyParagraphs.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-7 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-20 grid gap-5 md:grid-cols-2">
        <article className="rounded-sm border border-border/40 bg-card p-8">
          <GraduationCap className="mb-5 size-5 text-muted-foreground" />
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            {education.duration} · CGPA {education.cgpa}
          </p>
          <h3 className="mb-1 text-sm font-medium text-foreground">{education.degree}</h3>
          <p className="mb-6 text-sm text-muted-foreground">{education.institution}</p>
          <TagList items={education.coursework} />
        </article>
        <article className="rounded-sm border border-border/40 bg-card p-8">
          <Users className="mb-5 size-5 text-muted-foreground" />
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Community
          </p>
          <h3 className="mb-3 text-sm font-medium text-foreground">Leadership</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{profile.leadership}</p>
        </article>
      </div>

      <div className="mt-24">
        <div className="grid gap-8 pb-10 md:grid-cols-2 md:gap-12 md:pb-16">
          <h3 className="text-2xl font-medium leading-none tracking-tighter text-foreground md:text-4xl">
            How I work
          </h3>
          <p className="max-w-xl text-sm font-light leading-7 text-foreground md:text-lg md:leading-8">
            {profile.bio}
          </p>
        </div>
        {profile.principles.map(({ title, description }, index) => (
          <div
            key={title}
            className="grid gap-2 border-t border-border/40 py-3 md:grid-cols-2 md:gap-8"
          >
            <p className="flex items-start gap-4 text-sm leading-7 tracking-tight text-foreground">
              <span className="text-xs leading-7 tabular-nums text-muted-foreground">
                {String(index + 1).padStart(2, '0')}.
              </span>
              {title}
            </p>
            <p className="pl-9 text-sm leading-7 text-muted-foreground md:pl-0">{description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
