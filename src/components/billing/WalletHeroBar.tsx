'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useWorkspace } from '@/context/WorkspaceContext';
import { SPARKLINE_7D } from '@/lib/mock-data';
import { ARCHITECTURAL_EASE } from '@/lib/motion';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { ArchitecturalSwitch } from '@/components/ui/ArchitecturalSwitch';
import { EyebrowSquare } from '@/components/ui/BrandHairline';
import { cn } from '@/lib/utils';

export function WalletHeroBar() {
  const { coins, weeklyBurn, autoReload, setAutoReload } = useWorkspace();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const runwayWeeks = (coins / weeklyBurn).toFixed(1);

  return (
    <ArchitecturalCard as="section" aria-label="Wallet summary" className="p-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Live Balance & Badges */}
        <div className="lg:col-span-5 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <EyebrowSquare />
            <span className="font-mono text-mono-xs text-light-muted">
              Available wallet balance
            </span>
          </div>
          <div className="flex flex-wrap items-baseline gap-2.5">
            <AnimatedNumber
              value={coins}
              decimals={1}
              suffix=" Rabbit Coins"
              className="font-mono text-mono-lg text-light-on-surface tabular-nums whitespace-nowrap"
            />
            <span className="font-mono text-mono-2xs px-2 py-0.5 rounded-sm bg-paper border border-obsidian/10 text-light-on-surface-variant">
              Never expire
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-pass-surface text-pass-ink border border-pass/20 font-mono text-mono-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-pass" />
              <span>0 coins · Public OSS repos free</span>
            </span>
            <span className="font-mono text-mono-2xs text-light-muted tabular-nums">
              ~{runwayWeeks} weeks runway at current pace
            </span>
          </div>
        </div>

        {/* Weekly Burn Sparkline */}
        <div className="lg:col-span-4 px-4 py-3 rounded-lg bg-paper border border-obsidian/10 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-mono-2xs text-light-muted">
              {hoveredIdx !== null
                ? `${SPARKLINE_7D[hoveredIdx].fullDay} burn`
                : '7-day burn sparkline'}
            </span>
            <span className="font-mono text-mono-xs text-light-on-surface tabular-nums">
              {hoveredIdx !== null
                ? `${SPARKLINE_7D[hoveredIdx].coins.toFixed(1)} coins`
                : `${weeklyBurn.toFixed(1)} coins / wk`}
            </span>
          </div>
          <div
            className="flex items-end justify-between gap-2 h-12 pt-1.5"
            aria-label="Weekly coin burn chart"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {SPARKLINE_7D.map((bar, idx) => {
              const isHovered = hoveredIdx === idx;
              return (
                <div
                  key={`${bar.fullDay}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  className="flex-1 flex flex-col items-center gap-1 cursor-default"
                >
                  <div className="w-full h-7 flex items-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max(22, bar.heightPct)}%` }}
                      transition={{
                        duration: 0.4,
                        delay: idx * 0.035,
                        ease: ARCHITECTURAL_EASE,
                      }}
                      className={cn(
                        'w-full rounded-sm transition-colors duration-state-change',
                        bar.highlight
                          ? 'bg-brand-yellow border border-obsidian-solid'
                          : isHovered
                          ? 'bg-obsidian dark:bg-[#EFECE6]'
                          : idx === 2
                          ? 'bg-obsidian dark:bg-[#EFECE6]'
                          : idx === 3
                          ? 'bg-obsidian/60 dark:bg-[#EFECE6]/60'
                          : idx === 1
                          ? 'bg-obsidian/40 dark:bg-[#EFECE6]/40'
                          : idx === 6
                          ? 'bg-obsidian/30 dark:bg-[#EFECE6]/30'
                          : 'bg-obsidian/20 dark:bg-[#EFECE6]/20'
                      )}
                    />
                  </div>
                  <span
                    className={cn(
                      'font-mono text-mono-2xs transition-colors',
                      bar.highlight || isHovered
                        ? 'text-light-on-surface'
                        : 'text-light-muted'
                    )}
                  >
                    {bar.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Auto-Reload Threshold Toggle */}
        <div className="lg:col-span-3 px-4 py-3 rounded-lg bg-paper border border-obsidian/10 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-sm text-light-on-surface">Auto-reload</span>
            <ArchitecturalSwitch
              checked={autoReload}
              onChange={setAutoReload}
              ariaLabel="Toggle auto top-up below 15 coins"
            />
          </div>
          <p className="font-mono text-mono-2xs text-light-on-surface-variant tabular-nums">
            {autoReload
              ? 'Auto top-up below 15 coins (+30 Standard)'
              : 'Auto-reload paused · Manual top-up only'}
          </p>
        </div>
      </div>
    </ArchitecturalCard>
  );
}
