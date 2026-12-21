'use client';

import React, { useState } from 'react';
import { Hash } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { BrandHairline, EyebrowSquare } from '@/components/ui/BrandHairline';

export function SlackActivityCard() {
  const { pushToast } = useWorkspace();
  const [slackSynced, setSlackSynced] = useState(true);

  return (
    <ArchitecturalCard
      id="slack-sync"
      as="article"
      interactive
      className="lg:col-span-6 overflow-hidden flex flex-col justify-between scroll-mt-20"
    >
      <div className="p-5 flex flex-col gap-4">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <EyebrowSquare />
            <h2 className="font-title text-title-md text-light-on-surface">
              Collaborative activity &amp; Slack sync
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-pass-surface text-pass-ink border border-pass/20 font-mono text-mono-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-pass" />
            <span>{slackSynced ? '#pr-reviews synced' : '#pr-reviews paused'}</span>
          </span>
        </header>

        <ul className="divide-y divide-obsidian/10">
          <li className="py-2.5 flex items-center justify-between gap-3">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              <strong className="font-medium text-light-on-surface">m.chen</strong> approved peer
              review on <span className="font-mono text-mono-xs text-light-on-surface">PR #418</span>
            </span>
            <span className="font-mono text-mono-2xs text-light-muted shrink-0 tabular-nums">
              4m ago
            </span>
          </li>
          <li className="py-2.5 flex items-center justify-between gap-3">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              <strong className="font-medium text-light-on-surface">a.morgan</strong> overrode Low
              finding on <span className="font-mono text-mono-xs text-light-on-surface">PR #84</span>{' '}
              (intentional debounce)
            </span>
            <span className="font-mono text-mono-2xs text-light-muted shrink-0 tabular-nums">
              22m ago
            </span>
          </li>
          <li className="py-2.5 flex items-center justify-between gap-3">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              <strong className="font-medium text-light-on-surface">r.kapoor</strong> updated{' '}
              <span className="font-mono text-mono-xs text-light-on-surface">.gitrabbit.yaml</span>{' '}
              (strict AST)
            </span>
            <span className="font-mono text-mono-2xs text-light-muted shrink-0 tabular-nums">
              1h ago
            </span>
          </li>
          <li className="py-2.5 flex items-center justify-between gap-3">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Slack thread resolved in{' '}
              <span className="font-mono text-mono-xs text-light-on-surface">#pr-reviews</span> for{' '}
              <span className="font-mono text-mono-xs text-light-on-surface">MR #109</span>
            </span>
            <span className="font-mono text-mono-2xs text-light-muted shrink-0 tabular-nums">
              2h ago
            </span>
          </li>
        </ul>

        {/* Matte Obsidian Slack Channel Status */}
        <div className="rounded-lg bg-obsidian border border-white/10 p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Hash className="w-4 h-4 text-brand-yellow stroke-[1.5] shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="font-mono text-mono-xs text-on-obsidian truncate">
                Slack #pr-reviews · {slackSynced ? 'Connected' : 'Paused'}
              </span>
              <span className="font-mono text-mono-2xs text-on-obsidian-muted truncate">
                Real-time threads for P0/P1 findings &amp; spec drift
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              const next = !slackSynced;
              setSlackSynced(next);
              pushToast(
                next ? 'Slack sync resumed' : 'Slack sync paused',
                '#pr-reviews webhook status updated'
              );
            }}
            className="px-2.5 py-1 rounded bg-obsidian-elevated hover:bg-obsidian-hover text-on-obsidian border border-white/10 font-label text-label-sm whitespace-nowrap transition-colors"
          >
            Configure
          </button>
        </div>
      </div>

      {/* Signature 4px 4-Segment Brand Hairline */}
      <BrandHairline />
    </ArchitecturalCard>
  );
}
