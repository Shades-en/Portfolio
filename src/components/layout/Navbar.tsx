'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

import { buttonVariants } from '@/components/ui/button';
import { navLinks, social } from '@/lib/content';
import { cn } from '@/lib/utils';

import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

const navLinkClassName =
  'rounded-sm px-3 py-2 text-sm text-muted-foreground outline-none hover:bg-foreground/[0.09] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 active:opacity-70';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300',
        scrolled || menuOpen
          ? 'border-border/40 bg-background/80 backdrop-blur-xl'
          : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Logo />

        <nav className="hidden items-center lg:flex">
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} className={navLinkClassName}>
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 lg:gap-2">
          <ThemeToggle />
          <a
            href={social.resume}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(navLinkClassName, 'hidden lg:inline-flex')}
          >
            Resume
          </a>
          <a href="#contact" className={buttonVariants({ size: 'sm' })}>
            Contact
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-sm p-2 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 lg:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          'grid border-t border-border/40 transition-[grid-template-rows,opacity] duration-700 ease-spring lg:hidden',
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0',
        )}
      >
        <nav className="flex min-h-0 flex-col gap-1 overflow-hidden px-3">
          {[...navLinks, { label: 'Resume', href: social.resume }].map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className={cn(navLinkClassName, 'first:mt-3 last:mb-3')}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
