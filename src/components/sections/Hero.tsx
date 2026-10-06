import Image from 'next/image';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';

import { externalLinkProps } from '@/components/shared/ArrowLink';
import { buttonVariants } from '@/components/ui/button';
import { highlights, profile, social } from '@/lib/content';

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: social.linkedin.url, Icon: Linkedin },
  { label: 'GitHub', href: social.github.url, Icon: Github },
  { label: 'Email', href: social.email, Icon: Mail },
];

export function Hero() {
  return (
    <section id="top" className="pb-20 pt-28 md:pb-24 md:pt-40">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="load-in load-text mb-4 text-base font-medium text-accent">Hi, I&apos;m</p>
          <h1 className="load-in load-headline load-text text-5xl font-medium leading-none tracking-tighter text-foreground sm:text-6xl xl:text-7xl">
            {profile.name}
          </h1>
          <p className="load-in load-text load-delay-early mt-5 text-lg tracking-tight text-foreground md:text-xl">
            {profile.tagline} <span className="text-muted-foreground">· Lowe&apos;s</span>
          </p>
          <p className="load-in load-text load-delay-early mt-5 max-w-xl text-base leading-7 text-muted-foreground">
            {profile.intro}
          </p>

          <div className="load-in load-text load-delay-mid mt-8 flex flex-wrap items-center gap-4">
            <a href="#contact" className={buttonVariants()}>
              Get in touch
            </a>
            <a
              href="#projects"
              className="rounded-sm text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40"
            >
              See my work &rarr;
            </a>
          </div>

          <ul className="load-in load-text load-delay-late mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>

          <div className="load-in load-text load-delay-late mt-10 flex items-center gap-6 border-t border-border/40 pt-6">
            <ul className="flex gap-2">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...externalLinkProps(href)}
                    aria-label={label}
                    className="flex size-9 items-center justify-center rounded-full border border-border/60 text-muted-foreground outline-none hover:border-foreground/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 active:scale-95"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4" aria-hidden />
              {profile.location}
            </p>
          </div>
        </div>

        <div className="load-in load-surface load-delay-mid lg:col-span-5">
          <div className="relative mx-auto aspect-[3/4] max-w-md overflow-hidden rounded-lg bg-card shadow-frame lg:max-w-none">
            <Image
              src={profile.profileImage}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 28rem"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
