import React from 'react';
import { cn } from '@/lib/utils';

export function BrandHairline({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('h-1 w-full grid grid-cols-4 shrink-0', className)}
    >
      <div className="bg-obsidian dark:bg-[#EFECE6]/85" />
      <div className="bg-light-on-surface-variant" />
      <div className="bg-sand-border" />
      <div className="bg-brand-yellow" />
    </div>
  );
}

export function EyebrowSquare({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'w-1.5 h-1.5 rounded-none bg-brand-yellow border border-obsidian/40 shrink-0 inline-block',
        className
      )}
    />
  );
}

export function ArchitecturalSpinner({ className }: { className?: string }) {
  return (
    <svg
      className={cn('w-3.5 h-3.5 gr-spinner shrink-0', className)}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.5" />
      <path d="M8 2a6 6 0 0 1 6 6" stroke="#F5C518" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
