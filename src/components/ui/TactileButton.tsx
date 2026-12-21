'use client';

import React from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'obsidian' | 'secondary' | 'ghost' | 'icon';
type ButtonSize = 'sm' | 'md' | 'icon';

export interface TactileButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-yellow hover:bg-brand-yellow-hover text-on-brand-yellow border border-obsidian-solid dark:border-[#090908] shadow-[0_2px_0_#141413] dark:shadow-[0_2px_0_#000000] hover:-translate-y-[0.5px] active:translate-y-[1px] active:shadow-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-obsidian',
  obsidian:
    'bg-obsidian hover:bg-obsidian-hover text-light-on-primary border border-obsidian-solid dark:bg-[#EFECE6] dark:hover:bg-white dark:text-[#141413] dark:border-[#EFECE6] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-obsidian',
  secondary:
    'bg-light-surface hover:bg-paper-hover text-light-on-surface border border-obsidian/15 hover:border-obsidian/30 active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-obsidian',
  ghost:
    'bg-transparent hover:bg-paper-hover text-light-on-surface-variant hover:text-light-on-surface border border-transparent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-obsidian',
  icon:
    'bg-light-surface hover:bg-paper text-light-on-surface border border-obsidian/15 hover:border-obsidian/30 active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-obsidian',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-label-sm rounded',
  md: 'px-3.5 py-2 text-label-md rounded',
  icon: 'w-9 h-9 rounded',
};

export const TactileButton = React.forwardRef<HTMLButtonElement, TactileButtonProps>(
  ({ className, variant = 'secondary', size = 'md', type = 'button', ...props }, ref) => {
    const resolvedSize = variant === 'icon' ? 'icon' : size;
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center gap-1.5 font-label whitespace-nowrap select-none transition-[background-color,border-color,color,transform,box-shadow] duration-state-change ease-state-change disabled:opacity-60 disabled:cursor-not-allowed disabled:active:translate-y-0',
          variantClasses[variant],
          sizeClasses[resolvedSize],
          className
        )}
        {...props}
      />
    );
  }
);

TactileButton.displayName = 'TactileButton';
