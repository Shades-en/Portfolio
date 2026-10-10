import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { linkFocusClassName } from '@/components/shared/ArrowLink';
import { Section, SectionIntro } from '@/components/shared/Section';
import { articles, research } from '@/lib/content';
import { cn } from '@/lib/utils';

export function Writing() {
  return (
    <Section id="writing">
      <SectionIntro
        eyebrow="Writing"
        title="Research papers and technical notes."
        description="First-author IEEE papers from campus research, and articles on building memory and tooling for LLM systems."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {research.map((paper) => (
          <a
            key={paper.title}
            href={paper.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'group rounded-sm border border-border/40 bg-card p-8 hover:border-border/80 active:opacity-90',
              linkFocusClassName,
            )}
          >
            <p className="mb-5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              {paper.venue} · {paper.date}
            </p>
            <h3 className="mb-3 text-sm font-medium leading-snug text-foreground">{paper.title}</h3>
            <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{paper.description}</p>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary group-hover:underline">
              Read paper
              <ArrowRight className="size-3" />
            </span>
          </a>
        ))}
      </div>

      <div className="mt-16">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Articles
        </p>
        {articles.map((article) => (
          <a
            key={article.title}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-1 border-t border-border/40 py-4 outline-none hover:bg-foreground/[0.03] focus-visible:bg-foreground/[0.05] md:grid-cols-12 md:items-center md:gap-8"
          >
            <p className="text-sm text-foreground md:col-span-7">{article.title}</p>
            <p className="text-sm text-muted-foreground md:col-span-4">
              {article.venue} · {article.date}
            </p>
            <ArrowUpRight className="hidden size-4 justify-self-end text-muted-foreground transition-transform duration-300 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground md:col-span-1 md:block" />
          </a>
        ))}
      </div>
    </Section>
  );
}
