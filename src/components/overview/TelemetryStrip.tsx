'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useWorkspace } from '@/context/WorkspaceContext';
import { KPI_BY_TIMEFRAME } from '@/lib/mock-data';
import { ARCHITECTURAL_EASE, fadeUpItem, staggerContainer } from '@/lib/motion';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { EyebrowSquare } from '@/components/ui/BrandHairline';
import { cn, formatCoins } from '@/lib/utils';

export function TelemetryStrip() {
  const { timeframe, coins } = useWorkspace();
  const cards = KPI_BY_TIMEFRAME[timeframe];

  return (
    <motion.section
      id="telemetry"
      aria-label="Review telemetry"
      variants={staggerContainer(0.04)}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch scroll-mt-20"
    >
      {cards.map((card) => {
        const deltaText = card.delta.replace('{COINS}', formatCoins(coins));
        return (
          <motion.div key={card.id} variants={fadeUpItem} className="flex">
            <ArchitecturalCard
              as="article"
              interactive
              className="p-4 flex flex-col justify-between gap-2 w-full"
            >
              <div className="flex items-center gap-2">
                <EyebrowSquare />
                <span className="font-mono text-mono-xs text-light-muted">{card.label}</span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${card.id}-${timeframe}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
                  className={cn(
                    'flex items-baseline gap-x-2.5 gap-y-0.5',
                    card.nowrapValue && 'flex-wrap'
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-mono-lg text-light-on-surface tabular-nums',
                      card.nowrapValue && 'whitespace-nowrap'
                    )}
                  >
                    {card.value}
                  </span>
                  <span
                    className={cn(
                      'font-mono text-mono-xs tabular-nums',
                      card.nowrapValue && 'whitespace-nowrap',
                      card.deltaTone === 'pass' && 'text-pass-ink',
                      card.deltaTone === 'warning' && 'text-warning-ink',
                      card.deltaTone === 'muted' && 'text-light-muted'
                    )}
                  >
                    {deltaText}
                  </span>
                </motion.div>
              </AnimatePresence>

              <p className="font-body text-body-sm text-light-on-surface-variant">{card.detail}</p>
            </ArchitecturalCard>
          </motion.div>
        );
      })}
    </motion.section>
  );
}
