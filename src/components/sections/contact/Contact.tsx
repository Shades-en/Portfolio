import { Linkedin, Mail, MapPin } from 'lucide-react';

import { externalLinkProps } from '@/components/shared/ArrowLink';
import { Section, SectionIntro } from '@/components/shared/Section';
import { profile, social } from '@/lib/content';

import { ContactForm } from './ContactForm';

const CONTACT_DETAILS = [
  { label: 'Email', value: profile.email, href: social.email, Icon: Mail },
  { label: 'LinkedIn', value: profile.name, href: social.linkedin.url, Icon: Linkedin },
  { label: 'Based in', value: profile.location, Icon: MapPin },
];

export function Contact() {
  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionIntro
            eyebrow="Contact"
            title="Let's build something together"
            description="Roles, collaborations, or a hard problem you want a second pair of eyes on. Tell me what you're working on."
          />
          <dl className="mt-10 space-y-5">
            {CONTACT_DETAILS.map(({ label, value, href, Icon }) => (
              <div key={label} className="flex items-center gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border/60 text-muted-foreground">
                  <Icon className="size-4" aria-hidden />
                </span>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground">{label}</dt>
                  <dd className="text-sm text-foreground">
                    {href ? (
                      <a
                        href={href}
                        {...externalLinkProps(href)}
                        className="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/40"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
