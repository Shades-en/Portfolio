'use client';

import { useRef, useState, type KeyboardEvent } from 'react';

import { startYear, type Role } from '@/lib/content';
import { cn } from '@/lib/utils';

import { RoleCard } from './RoleCard';

const NAVIGATION_KEYS: Record<string, (index: number, count: number) => number> = {
  ArrowRight: (index, count) => (index + 1) % count,
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_, count) => count - 1,
};

export function RoleTimeline({ roles }: { roles: readonly Role[] }) {
  const [selected, setSelected] = useState(roles.length - 1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const role = roles[selected];

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const next = NAVIGATION_KEYS[event.key]?.(selected, roles.length);
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="mt-14">
      <div className="-mx-6 overflow-x-auto px-6 pb-2">
        <div
          role="tablist"
          aria-label="Roles by year"
          onKeyDown={handleKeyDown}
          className="relative grid min-w-[36rem]"
          style={{ gridTemplateColumns: `repeat(${roles.length}, minmax(0, 1fr))` }}
        >
          <span aria-hidden className="absolute inset-x-0 top-1 h-0.5 bg-border" />
          <span
            aria-hidden
            className="absolute inset-x-0 top-1 h-0.5 origin-left bg-accent transition-transform duration-500 ease-spring"
            style={{ transform: `scaleX(${selected / roles.length})` }}
          />
          {roles.map((item, index) => {
            const isSelected = index === selected;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                id={`role-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="role-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelected(index)}
                className="group relative flex flex-col items-start gap-3 rounded-sm pb-2 pr-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
              >
                <span
                  aria-hidden
                  className={cn(
                    'size-[11px] rounded-full border-2 bg-background transition-transform duration-300 ease-spring',
                    isSelected
                      ? 'scale-125 border-accent bg-accent'
                      : 'border-border group-hover:border-foreground/50',
                  )}
                />
                <span
                  className={cn(
                    'text-xs font-medium uppercase tracking-widest',
                    isSelected ? 'text-accent' : 'text-muted-foreground',
                  )}
                >
                  {startYear(item.duration)}
                </span>
                <span
                  className={cn(
                    'text-sm tracking-tight',
                    isSelected ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground',
                  )}
                >
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={role.id}
        id="role-panel"
        role="tabpanel"
        aria-labelledby={`role-tab-${role.id}`}
        className="swap-in mt-8"
      >
        <RoleCard role={role} />
      </div>
    </div>
  );
}
