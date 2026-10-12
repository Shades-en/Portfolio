'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { sendContactEmail, type ContactFormData } from '@/lib/actions/contact';
import { profile, social } from '@/lib/content';
import { cn } from '@/lib/utils';

function Field({ id, label, children, className }: { id: string; label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('space-y-2', className)}>
      <label htmlFor={id} className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as unknown as ContactFormData;

    setIsSubmitting(true);
    try {
      const result = await sendContactEmail(data);
      if (result.success) {
        toast.success(result.message);
        form.reset();
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-12 max-w-5xl rounded-sm bg-card p-5 md:p-6 lg:p-8">
      <div className="mb-6 flex items-start justify-between gap-6 border-b border-border/40 pb-5">
        <div>
          <p className="text-sm font-medium text-foreground">Send a message</p>
          <p className="mt-1 text-xs text-muted-foreground md:text-sm">
            A few details help me reply with something useful.
          </p>
        </div>
        <p className="hidden rounded-sm border border-border/40 bg-background/70 px-3 py-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground md:block">
          4 fields
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field id="name" label="Your name">
          <Input id="name" name="name" required autoComplete="name" placeholder="Your name" />
        </Field>
        <Field id="email" label="Email">
          <Input id="email" name="email" type="email" required autoComplete="email" placeholder="email@website.com" />
        </Field>
        <Field id="subject" label="Subject" className="md:col-span-2">
          <Input id="subject" name="subject" required placeholder="Collaboration, role, or project" />
        </Field>
        <Field id="message" label="Message" className="md:col-span-2">
          <Textarea id="message" name="message" required rows={5} placeholder="What are you building?" />
        </Field>
      </div>

      <div className="mt-6 flex flex-col gap-5 border-t border-border/40 pt-5 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-xs text-muted-foreground lg:text-sm">
          Prefer email?{' '}
          <a href={social.email} className="underline underline-offset-4 hover:text-foreground">
            {profile.email}
          </a>
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full lg:w-auto">
          {isSubmitting ? 'Sending…' : 'Send message'}
          <ArrowRight />
        </Button>
      </div>
    </form>
  );
}
