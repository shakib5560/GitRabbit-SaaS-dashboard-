'use client';

import React from 'react';
import Link from 'next/link';
import { useWorkspace } from '@/context/WorkspaceContext';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { EyebrowSquare } from '@/components/ui/BrandHairline';
import { CopyCodeButton } from '@/components/ui/CopyCodeButton';

export function CollaborationStrip() {
  const { reviewProfile } = useWorkspace();
  const yamlPreviewText = `reviews:\n  profile: "${reviewProfile}"\n  spec_verification: ["jira", "linear"]\n  zero_retention: true\n  team_learnings: 24_active_rules`;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* LEFT (6 cols): Team Collaboration & Activity Feed */}
      <ArchitecturalCard
        as="article"
        interactive
        className="lg:col-span-6 p-5 flex flex-col justify-between gap-4"
      >
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              <span className="w-7 h-7 rounded-full bg-obsidian dark:bg-[#2A2925] text-light-on-primary border-2 border-light-surface flex items-center justify-center font-mono text-mono-2xs">
                AM
              </span>
              <span className="w-7 h-7 rounded-full bg-gold-wash text-light-on-surface border-2 border-light-surface flex items-center justify-center font-mono text-mono-2xs">
                MC
              </span>
              <span className="w-7 h-7 rounded-full bg-paper text-light-on-surface border-2 border-light-surface flex items-center justify-center font-mono text-mono-2xs">
                RK
              </span>
              <span className="w-7 h-7 rounded-full bg-paper-hover text-light-muted border-2 border-light-surface flex items-center justify-center font-mono text-mono-2xs">
                +9
              </span>
            </div>
            <div className="flex flex-col">
              <h2 className="font-title text-title-md text-light-on-surface">
                Team &amp; access
              </h2>
              <span className="font-mono text-mono-2xs text-light-muted tabular-nums">
                2 Admins · 5 Maintainers · 5 Reviewers
              </span>
            </div>
          </div>
          <Link
            href="/team"
            className="px-3 py-1.5 rounded bg-obsidian hover:bg-obsidian-hover text-light-on-primary dark:bg-[#EFECE6] dark:hover:bg-white dark:text-[#141413] font-label text-label-sm transition-colors duration-state-change whitespace-nowrap"
          >
            + Invite member
          </Link>
        </header>

        <ul className="divide-y divide-obsidian/10">
          <li className="py-2 flex items-center justify-between gap-3">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              <strong className="font-medium text-light-on-surface">m.chen</strong> approved peer
              review on <span className="font-mono text-mono-xs text-light-on-surface">PR #418</span>
            </span>
            <span className="font-mono text-mono-2xs text-light-muted shrink-0 tabular-nums">
              4m ago
            </span>
          </li>
          <li className="py-2 flex items-center justify-between gap-3">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              <strong className="font-medium text-light-on-surface">@gitrabbit</strong> captured
              Team Learning:{' '}
              <span className="font-mono text-mono-xs text-light-on-surface">idempotency-key</span>
            </span>
            <span className="font-mono text-mono-2xs text-light-muted shrink-0 tabular-nums">
              18m ago
            </span>
          </li>
          <li className="py-2 flex items-center justify-between gap-3">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              <strong className="font-medium text-light-on-surface">r.kapoor</strong> updated{' '}
              <span className="font-mono text-mono-xs text-light-on-surface">.gitrabbit.yaml</span>{' '}
              (strict AST)
            </span>
            <span className="font-mono text-mono-2xs text-light-muted shrink-0 tabular-nums">
              1h ago
            </span>
          </li>
          <li className="py-2 flex items-center justify-between gap-3">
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
      </ArchitecturalCard>

      {/* RIGHT (6 cols): Active .gitrabbit.yaml & Codebase Intelligence Card */}
      <ArchitecturalCard
        as="article"
        interactive
        className="lg:col-span-6 p-5 flex flex-col justify-between gap-3.5"
      >
        <header className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-0.5 min-w-0">
            <div className="flex items-center gap-2">
              <EyebrowSquare />
              <h2 className="font-title text-title-md text-light-on-surface">
                Codebase intelligence &amp; .gitrabbit.yaml
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-mono-2xs text-light-muted">
              <span>
                Profile:{' '}
                <strong className="font-medium text-light-on-surface">{reviewProfile}</strong>
              </span>
              <span>·</span>
              <span>
                Team Learnings:{' '}
                <strong className="font-medium text-light-on-surface tabular-nums">24 rules</strong>
              </span>
              <span>·</span>
              <span>
                Spec: <strong className="font-medium text-light-on-surface">Jira + Linear</strong>
              </span>
            </div>
          </div>
          <Link
            href="/repositories#yaml-workbench"
            className="px-3 py-1.5 rounded bg-light-surface hover:bg-paper text-light-on-surface border border-obsidian/15 font-label text-label-sm transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Edit rules
          </Link>
        </header>

        {/* Matte Obsidian .gitrabbit.yaml Preview */}
        <div className="rounded-lg bg-obsidian border border-white/10 overflow-hidden">
          <div className="bg-obsidian-elevated px-3.5 py-1.5 border-b border-white/10 flex items-center justify-between gap-2">
            <span className="font-mono text-mono-2xs text-on-obsidian-body">
              .gitrabbit.yaml · billing-api
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-mono-2xs text-pass-dark-ink">Valid schema</span>
              <CopyCodeButton label=".gitrabbit.yaml" text={yamlPreviewText} />
            </div>
          </div>
          <pre className="bg-obsidian-well p-3 font-mono text-mono-2xs leading-relaxed overflow-x-auto text-on-obsidian">
            <code>
              <span className="text-brand-yellow">reviews:</span>
              {'\n  '}
              <span className="text-brand-yellow">profile:</span>{' '}
              <span className="text-pass-dark-ink">&quot;{reviewProfile}&quot;</span>
              {'\n  '}
              <span className="text-brand-yellow">spec_verification:</span> [
              <span className="text-pass-dark-ink">&quot;jira&quot;</span>,{' '}
              <span className="text-pass-dark-ink">&quot;linear&quot;</span>]
              {'\n  '}
              <span className="text-brand-yellow">zero_retention:</span>{' '}
              <span className="text-pass-dark-ink">true</span>
              {'\n  '}
              <span className="text-brand-yellow">team_learnings:</span>{' '}
              <span className="text-pass-dark-ink">24_active_rules</span>
            </code>
          </pre>
        </div>
      </ArchitecturalCard>
    </section>
  );
}
