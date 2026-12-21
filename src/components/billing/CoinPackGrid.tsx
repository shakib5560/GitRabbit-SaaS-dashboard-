'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { fadeUpItem, staggerContainer } from '@/lib/motion';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { TactileButton } from '@/components/ui/TactileButton';

export function CoinPackGrid() {
  const { topUpCoins, pushToast } = useWorkspace();

  return (
    <motion.section
      aria-label="Rabbit Coin packs"
      variants={staggerContainer(0.05)}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch"
    >
      {/* Starter */}
      <motion.div variants={fadeUpItem} className="flex">
        <ArchitecturalCard
          as="article"
          className="p-5 flex flex-col justify-between gap-4 w-full shadow-none"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-light-on-surface">Starter</h2>
              <span className="font-mono text-mono-2xs px-2 py-0.5 rounded-sm bg-paper border border-obsidian/10 text-light-muted">
                Trial used
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-mono-lg text-light-on-surface tabular-nums">$0</span>
              <span className="font-mono text-mono-sm text-light-muted tabular-nums">
                · 5 coins
              </span>
            </div>
            <ul className="flex flex-col gap-2 pt-2 border-t border-obsidian/10 font-body text-body-sm text-light-on-surface-variant">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-pass-ink stroke-[1.5] shrink-0" />
                <span>Full AST &amp; 40+ SAST checks</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-pass-ink stroke-[1.5] shrink-0" />
                <span>Spec verification preview</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-pass-ink stroke-[1.5] shrink-0" />
                <span>Public OSS repos free</span>
              </li>
            </ul>
          </div>
          <button
            type="button"
            disabled
            className="w-full py-2 px-3 rounded bg-paper text-light-muted border border-obsidian/10 font-label text-label-sm cursor-not-allowed opacity-70"
          >
            Trial redeemed
          </button>
        </ArchitecturalCard>
      </motion.div>

      {/* Standard */}
      <motion.div variants={fadeUpItem} className="flex">
        <ArchitecturalCard
          as="article"
          interactive
          className="p-5 flex flex-col justify-between gap-4 w-full"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-light-on-surface">Standard</h2>
              <span className="font-mono text-mono-2xs px-2 py-0.5 rounded-sm bg-paper border border-obsidian/10 text-light-on-surface-variant">
                One-time pack
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-mono-lg text-light-on-surface tabular-nums">$10</span>
              <span className="font-mono text-mono-sm text-light-muted tabular-nums">
                · 30 coins
              </span>
            </div>
            <ul className="flex flex-col gap-2 pt-2 border-t border-obsidian/10 font-body text-body-sm text-light-on-surface-variant">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-pass-ink stroke-[1.5] shrink-0" />
                <span>~25–35 PR &amp; peer reviews</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-pass-ink stroke-[1.5] shrink-0" />
                <span>Coins never expire</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-pass-ink stroke-[1.5] shrink-0" />
                <span>Unlimited workspace seats</span>
              </li>
            </ul>
          </div>
          <TactileButton
            variant="secondary"
            size="sm"
            onClick={() => topUpCoins(30, 'Standard', '$10')}
            className="w-full py-2"
          >
            Buy Standard · $10
          </TactileButton>
        </ArchitecturalCard>
      </motion.div>

      {/* Power (Featured Matte Obsidian) */}
      <motion.div variants={fadeUpItem} className="flex">
        <ArchitecturalCard
          as="article"
          obsidian
          interactive
          className="p-5 flex flex-col justify-between gap-4 w-full"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-on-obsidian">Power</h2>
              <span className="font-mono text-mono-2xs px-2 py-0.5 rounded-sm bg-brand-yellow text-on-brand-yellow">
                Most popular
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-mono-lg text-brand-yellow tabular-nums">$30</span>
              <span className="font-mono text-mono-sm text-on-obsidian-body tabular-nums">
                · 100 coins
              </span>
            </div>
            <ul className="flex flex-col gap-2 pt-2 border-t border-white/10 font-body text-body-sm text-on-obsidian-body">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-pass-dark-ink stroke-[1.5] shrink-0" />
                <span>~85–110 PR &amp; spec reviews</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-pass-dark-ink stroke-[1.5] shrink-0" />
                <span>Priority AST + 1-click patches</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-pass-dark-ink stroke-[1.5] shrink-0" />
                <span>$0.30 / coin · Auto-reload ready</span>
              </li>
            </ul>
          </div>
          <TactileButton
            variant="primary"
            size="sm"
            onClick={() => topUpCoins(100, 'Power', '$30')}
            className="w-full py-2"
          >
            Buy Power · $30
          </TactileButton>
        </ArchitecturalCard>
      </motion.div>

      {/* Enterprise */}
      <motion.div variants={fadeUpItem} className="flex">
        <ArchitecturalCard
          as="article"
          interactive
          className="p-5 flex flex-col justify-between gap-4 w-full"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-light-on-surface">Enterprise</h2>
              <span className="font-mono text-mono-2xs px-2 py-0.5 rounded-sm bg-gold-wash border border-brand-yellow/50 text-light-on-surface">
                SLA
              </span>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-mono text-mono-lg text-light-on-surface tabular-nums">
                Custom
              </span>
              <span className="font-mono text-mono-sm text-light-muted whitespace-nowrap">
                · ∞ Unlimited
              </span>
            </div>
            <ul className="flex flex-col gap-2 pt-2 border-t border-obsidian/10 font-body text-body-sm text-light-on-surface-variant">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-pass-ink stroke-[1.5] shrink-0" />
                <span>Self-hosted Docker runners</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-pass-ink stroke-[1.5] shrink-0" />
                <span>SAML SSO &amp; SCIM provisioning</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-pass-ink stroke-[1.5] shrink-0" />
                <span>Dedicated zero-retention VPC</span>
              </li>
            </ul>
          </div>
          <TactileButton
            variant="obsidian"
            size="sm"
            onClick={() =>
              pushToast('Enterprise request queued', 'Our engineering lead will reach out shortly')
            }
            className="w-full py-2"
          >
            Contact sales
          </TactileButton>
        </ArchitecturalCard>
      </motion.div>
    </motion.section>
  );
}
