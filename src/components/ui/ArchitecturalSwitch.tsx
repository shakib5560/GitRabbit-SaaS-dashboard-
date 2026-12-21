'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ARCHITECTURAL_EASE } from '@/lib/motion';

interface ArchitecturalSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel: string;
  className?: string;
}

export function ArchitecturalSwitch({
  checked,
  onChange,
  ariaLabel,
  className,
}: ArchitecturalSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex items-center p-0.5 h-5 w-9 shrink-0 cursor-pointer rounded-full border transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-obsidian',
        checked
          ? 'bg-brand-yellow border-obsidian-solid dark:border-[#0B0B0A]'
          : 'bg-paper-hover border-obsidian/25',
        className
      )}
    >
      <motion.span
        animate={{ x: checked ? 16 : 0 }}
        transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
        className={cn(
          'pointer-events-none inline-block h-3.5 w-3.5 rounded-full',
          checked ? 'bg-obsidian' : 'bg-obsidian dark:bg-[#8A857C]'
        )}
      />
    </button>
  );
}
