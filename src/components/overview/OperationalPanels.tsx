'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GitBranch, GitCommitHorizontal, Github, Gitlab } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { ARCHITECTURAL_EASE } from '@/lib/motion';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { EyebrowSquare } from '@/components/ui/BrandHairline';
import { TactileButton } from '@/components/ui/TactileButton';
import { cn } from '@/lib/utils';

export function OperationalPanels() {
  const { coins, topUpCoins } = useWorkspace();
  const [selectedPack, setSelectedPack] = useState<'standard' | 'power'>('power');

  const packDetails =
    selectedPack === 'power'
      ? { name: 'Power', coins: 100, price: '$30' }
      : { name: 'Standard', coins: 30, price: '$10' };

  return (
    <div className="lg:col-span-4 flex flex-col gap-5">
      {/* Panel A: Git Provider Integrations Hub */}
      <ArchitecturalCard as="article" interactive className="p-4 flex flex-col gap-3">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <EyebrowSquare />
            <h2 className="font-title text-title-md text-light-on-surface">Git providers</h2>
          </div>
          <Link
            href="/repositories"
            className="font-label text-label-sm text-light-muted hover:text-light-on-surface transition-colors"
          >
            Manage
          </Link>
        </header>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-paper border border-obsidian/10 transition-colors hover:border-obsidian/20">
            <div className="flex items-center gap-2.5">
              <Github className="w-4 h-4 text-light-on-surface stroke-[1.5]" />
              <span className="font-label text-label-sm text-light-on-surface">GitHub</span>
            </div>
            <span className="flex items-center gap-1.5 font-mono text-mono-2xs text-pass-ink tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-pass" />
              <span>Connected · 8 repos</span>
            </span>
          </div>

          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-paper border border-obsidian/10 transition-colors hover:border-obsidian/20">
            <div className="flex items-center gap-2.5">
              <Gitlab className="w-4 h-4 text-light-on-surface stroke-[1.5]" />
              <span className="font-label text-label-sm text-light-on-surface">GitLab</span>
            </div>
            <span className="flex items-center gap-1.5 font-mono text-mono-2xs text-pass-ink tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-pass" />
              <span>Connected · 3 repos</span>
            </span>
          </div>

          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-paper border border-obsidian/10 transition-colors hover:border-obsidian/20">
            <div className="flex items-center gap-2.5">
              <GitCommitHorizontal className="w-4 h-4 text-light-on-surface stroke-[1.5]" />
              <span className="font-label text-label-sm text-light-on-surface">Bitbucket</span>
            </div>
            <span className="flex items-center gap-1.5 font-mono text-mono-2xs text-pass-ink tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-pass" />
              <span>Connected · 2 repos</span>
            </span>
          </div>

          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-light-surface border border-obsidian/10 transition-colors hover:border-obsidian/20">
            <div className="flex items-center gap-2.5">
              <GitBranch className="w-4 h-4 text-light-on-surface stroke-[1.5]" />
              <span className="font-label text-label-sm text-light-on-surface">Generic Git</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-mono-2xs text-light-muted tabular-nums">
                1 SSH repo
              </span>
              <Link
                href="/repositories?connect=generic"
                className="font-mono text-mono-2xs text-light-on-surface hover:underline"
              >
                + Add remote
              </Link>
            </div>
          </div>
        </div>

        <footer className="pt-2 border-t border-obsidian/10">
          <p className="font-mono text-mono-2xs text-light-muted">
            CLI &amp; IDE connected: VS Code · Cursor · Slack #pr-reviews
          </p>
        </footer>
      </ArchitecturalCard>

      {/* Panel B: Quick Rabbit Coin Top-Up & Burn Breakdown */}
      <ArchitecturalCard as="article" interactive className="p-4 flex flex-col gap-3.5">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <EyebrowSquare />
            <h2 className="font-title text-title-md text-light-on-surface">
              Coin burn &amp; top-up
            </h2>
          </div>
          <AnimatedNumber
            value={coins}
            decimals={1}
            suffix=" Coins"
            className="font-mono text-mono-xs text-light-on-surface tabular-nums"
          />
        </header>

        {/* 3-Bar Horizontal Usage Breakdown */}
        <div className="flex flex-col gap-2">
          <div className="w-full h-2 rounded-full bg-paper overflow-hidden flex gap-0.5">
            <motion.div
              className="h-full bg-obsidian dark:bg-[#EFECE6]"
              initial={{ width: 0 }}
              animate={{ width: '58%' }}
              transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
              title="PR Reviews 58%"
            />
            <motion.div
              className="h-full bg-brand-yellow"
              initial={{ width: 0 }}
              animate={{ width: '27%' }}
              transition={{ duration: 0.45, delay: 0.08, ease: ARCHITECTURAL_EASE }}
              title="Spec Verification 27%"
            />
            <motion.div
              className="h-full bg-sand-border"
              initial={{ width: 0 }}
              animate={{ width: '15%' }}
              transition={{ duration: 0.45, delay: 0.16, ease: ARCHITECTURAL_EASE }}
              title="Unit Tests & Patches 15%"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-mono-2xs text-light-muted tabular-nums">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-sm bg-obsidian dark:bg-[#EFECE6]" />
              PR Reviews 58%
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-sm bg-brand-yellow" />
              Spec 27%
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-sm bg-sand-border" />
              Patches 15%
            </span>
          </div>
        </div>

        {/* Quick-Buy Pack Pills */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setSelectedPack('standard')}
            className={cn(
              'p-2.5 rounded-lg border text-left transition-colors duration-state-change',
              selectedPack === 'standard'
                ? 'bg-gold-wash border-brand-yellow'
                : 'bg-paper hover:bg-paper-hover border-obsidian/15'
            )}
          >
            <div className="font-label text-label-sm text-light-on-surface font-semibold">
              Standard
            </div>
            <div className="font-mono text-mono-2xs text-light-muted tabular-nums">
              30 coins · $10
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedPack('power')}
            className={cn(
              'p-2.5 rounded-lg border text-left transition-colors duration-state-change',
              selectedPack === 'power'
                ? 'bg-gold-wash border-brand-yellow'
                : 'bg-paper hover:bg-paper-hover border-obsidian/15'
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm font-semibold text-light-on-surface">
                Power
              </span>
              <span className="font-mono text-mono-2xs text-warning-ink">Best</span>
            </div>
            <div className="font-mono text-mono-2xs text-light-on-surface-variant tabular-nums">
              100 coins · $30
            </div>
          </button>
        </div>

        <TactileButton
          variant="primary"
          size="sm"
          onClick={() =>
            topUpCoins(packDetails.coins, packDetails.name, packDetails.price)
          }
          className="w-full py-2 font-semibold"
        >
          Buy pack · {packDetails.price} ({packDetails.coins} coins)
        </TactileButton>
      </ArchitecturalCard>
    </div>
  );
}
