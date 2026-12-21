'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface ArchitecturalCardProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'article' | 'section';
  interactive?: boolean;
  obsidian?: boolean;
}

export function ArchitecturalCard({
  as: Component = 'div',
  interactive = false,
  obsidian = false,
  className,
  children,
  ...props
}: ArchitecturalCardProps) {
  return (
    <Component
      className={cn(
        'rounded-xl shadow-arch transition-[border-color,box-shadow] duration-state-change ease-state-change',
        obsidian
          ? 'bg-obsidian dark:bg-[#0D0D0C] text-on-obsidian border border-white/10 dark:border-brand-yellow/35'
          : 'bg-light-surface text-light-on-surface border border-obsidian/10',
        interactive && !obsidian && 'hover:border-obsidian/25 hover:shadow-arch-hover',
        interactive && obsidian && 'hover:border-white/20 dark:hover:border-brand-yellow/55',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
