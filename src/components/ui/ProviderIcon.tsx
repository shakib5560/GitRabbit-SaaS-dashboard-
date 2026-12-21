'use client';

import React from 'react';
import { GitBranch, GitCommitHorizontal, Github, Gitlab } from 'lucide-react';
import type { GitProvider } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export function ProviderIcon({
  provider,
  className,
}: {
  provider: GitProvider;
  className?: string;
}) {
  const cls = cn('w-3.5 h-3.5 stroke-[1.5]', className);
  if (provider === 'github') return <Github className={cls} />;
  if (provider === 'gitlab') return <Gitlab className={cls} />;
  if (provider === 'bitbucket') return <GitCommitHorizontal className={cls} />;
  return <GitBranch className={cls} />;
}
