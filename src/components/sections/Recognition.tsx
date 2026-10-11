import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

import { Section, SectionIntro } from '@/components/shared/Section';
import { awards, certifications } from '@/lib/content';

const ROW_CLASS_NAME =
  'grid gap-1 px-0 py-4 md:grid-cols-12 md:items-start md:gap-4 md:px-7 md:py-4';

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="py-1 text-xs font-medium uppercase tracking-widest text-muted-foreground md:border-b md:border-border/35 md:bg-background/25 md:px-7 md:py-4 md:text-sm md:text-foreground/90">
        {title}
      </p>
      <div className="divide-y divide-border/30 md:divide-y-0">{children}</div>
    </div>
  );
}

function ViewLink({ href, label }: { href?: string; label: string }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group inline-flex items-center gap-1.5 justify-self-end rounded-sm text-sm font-medium text-foreground outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring/40"
    >
      View
      <ArrowUpRight className="size-4 transition-transform duration-300 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

export function Recognition() {
  return (
    <Section id="recognition">
      <SectionIntro
        eyebrow="Recognition"
        title="Awards and certifications."
        description="Recognition from Lowe's, Unisys, and university competitions, alongside the coursework certifications behind the fundamentals."
      />

      <div className="mt-12 flex flex-col gap-6 md:gap-2 md:rounded-sm md:bg-card/35 md:dark:bg-card">
        <Group title="Awards">
          {awards.map((award) => (
            <div key={award.title} className={ROW_CLASS_NAME}>
              <div className="md:col-span-6">
                <p className="text-sm text-foreground">{award.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{award.description}</p>
              </div>
              <p className="text-sm text-muted-foreground md:col-span-3">{award.organization}</p>
              <p className="text-sm tabular-nums text-muted-foreground md:col-span-2">{award.year}</p>
              <div className="md:col-span-1 md:flex md:justify-end">
                <ViewLink href={award.url} label={`View ${award.title}`} />
              </div>
            </div>
          ))}
        </Group>

        <Group title="Certifications">
          {certifications.map((certification) => (
            <div key={certification.id} className={ROW_CLASS_NAME}>
              <div className="md:col-span-6">
                <p className="text-sm text-foreground">{certification.title}</p>
                <ul className="mt-2 space-y-1">
                  {certification.certificates.map((certificate) => (
                    <li key={certificate.credentialId}>
                      <a
                        href={certificate.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 rounded-sm text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40"
                      >
                        {certificate.title}
                        <ArrowUpRight className="size-3 opacity-60 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm text-muted-foreground md:col-span-3">{certification.provider}</p>
              <p className="text-sm tabular-nums text-muted-foreground md:col-span-2">
                {certification.year}
              </p>
            </div>
          ))}
        </Group>
      </div>
    </Section>
  );
}
