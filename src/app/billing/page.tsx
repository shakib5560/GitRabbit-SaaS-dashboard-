import React from 'react';
import { WalletHeroBar } from '@/components/billing/WalletHeroBar';
import { CoinPackGrid } from '@/components/billing/CoinPackGrid';
import { CoinLedgerTable } from '@/components/billing/CoinLedgerTable';

const METERING_TILES = [
  {
    title: 'Diff & Graph Complexity',
    range: '0.2–0.6c',
    tone: 'muted' as const,
    body: 'Scales by changed AST nodes and cross-file caller graph depth.',
  },
  {
    title: 'Prompt & Spec Context',
    range: '0.1–0.3c',
    tone: 'muted' as const,
    body: 'Jira/Linear ticket verification and @gitrabbit Team Learnings.',
  },
  {
    title: 'Analysis & Patch Depth',
    range: '0.2–0.4c',
    tone: 'muted' as const,
    body: '40+ SAST analyzers plus verified 1-click patch synthesis.',
  },
  {
    title: 'Public OSS = 0 coins',
    range: '0.0c',
    tone: 'pass' as const,
    body: 'All public open-source repositories are metered at zero cost.',
  },
];

export default function BillingPage() {
  return (
    <>
      <WalletHeroBar />

      <CoinPackGrid />

      {/* Usage Metering Breakdown */}
      <section
        aria-label="Dynamic usage metering"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
      >
        {METERING_TILES.map((tile) => (
          <div
            key={tile.title}
            className="bg-paper rounded-lg border border-obsidian/10 hover:border-obsidian/20 p-4 flex flex-col gap-1.5 transition-colors duration-state-change"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-light-on-surface">{tile.title}</span>
              <span
                className={`font-mono text-mono-2xs tabular-nums ${
                  tile.tone === 'pass' ? 'text-pass-ink' : 'text-light-muted'
                }`}
              >
                {tile.range}
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">{tile.body}</p>
          </div>
        ))}
      </section>

      <CoinLedgerTable />
    </>
  );
}
