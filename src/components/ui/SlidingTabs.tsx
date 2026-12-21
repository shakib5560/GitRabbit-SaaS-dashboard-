'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { TRANSITION_SURFACE } from '@/lib/motion';

export interface SlidingTabOption<T extends string> {
  value: T;
  label: string;
}

interface SlidingTabsProps<T extends string> {
  options: SlidingTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  ariaLabel: string;
  size?: 'sm' | 'xs';
  mono?: boolean;
  className?: string;
}

export function SlidingTabs<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  ariaLabel,
  size = 'sm',
  mono = false,
  className,
}: SlidingTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex flex-wrap items-center gap-0.5 rounded bg-paper border border-obsidian/10',
        size === 'sm' ? 'p-1' : 'p-0.5',
        className
      )}
    >
      {options.map((opt) => {
        const isActive = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.value)}
            className={cn(
              'relative rounded-md transition-colors duration-state-change ease-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-obsidian',
              size === 'sm' ? 'px-2.5 py-1' : 'px-2 py-1',
              mono ? 'font-mono text-mono-2xs' : 'font-label text-label-sm',
              isActive
                ? 'text-light-on-surface'
                : 'text-light-muted hover:text-light-on-surface'
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={TRANSITION_SURFACE}
                className="absolute inset-0 rounded-md bg-light-surface border border-obsidian/10 shadow-sm"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
