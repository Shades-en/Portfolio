import { Eyebrow } from '@/components/shared/Section';

import { ContactForm } from './ContactForm';

export function Contact() {
  return (
    <section id="contact" className="border-t border-border/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Eyebrow className="mb-4">Contact</Eyebrow>
        <h2 className="max-w-4xl text-3xl font-medium leading-none tracking-tight text-foreground md:text-5xl">
          Let&apos;s build something together
        </h2>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
          Roles, collaborations, or a hard problem you want a second pair of eyes on. Tell me what
          you&apos;re working on.
        </p>
        <ContactForm />
      </div>
    </section>
  );
}
