'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { cn } from '@/lib/utils';

interface CopyCodeButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export function CopyCodeButton({ text, label = 'Copy', className }: CopyCodeButtonProps) {
  const { pushToast } = useWorkspace();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    pushToast('Copied to clipboard', label);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-sm font-mono text-[11px] leading-[14px] text-on-obsidian-muted hover:text-on-obsidian hover:bg-white/10 transition-colors duration-state-change whitespace-nowrap',
        copied && 'text-pass-dark-ink',
        className
      )}
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 stroke-[1.5]" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3 stroke-[1.5]" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
