import { Mail } from 'lucide-react';

import { externalLinkProps } from '@/components/shared/ArrowLink';
import { externalLinks, navLinks, profile, seo, social } from '@/lib/content';

import { Logo } from './Logo';

const FOOTER_COLUMNS = [
  { title: 'Portfolio', links: navLinks.slice(0, 4) },
  {
    title: 'More',
    links: [
      { label: 'Writing', href: '#writing' },
      { label: 'Recognition', href: '#recognition' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  { title: 'Elsewhere', links: externalLinks },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <Logo compact className="mb-4" />
            <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">{seo.description}</p>
            <a
              href={social.email}
              className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
            >
              <Mail className="size-3 shrink-0" aria-hidden />
              {profile.email}
            </a>
          </div>

          {FOOTER_COLUMNS.map(({ title, links }) => (
            <div key={title}>
              <h4 className="mb-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...externalLinkProps(href)}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/40 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/60">Built with Next.js in {profile.location}.</p>
        </div>
      </div>
    </footer>
  );
}
