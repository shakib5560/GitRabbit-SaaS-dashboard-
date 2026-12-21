'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import type { LedgerKind } from '@/lib/mock-data';
import { ARCHITECTURAL_EASE } from '@/lib/motion';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { BrandHairline, EyebrowSquare } from '@/components/ui/BrandHairline';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { cn } from '@/lib/utils';

type LedgerFilter = 'all' | LedgerKind;

const LEDGER_TABS: Array<{ value: LedgerFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'pr', label: 'PR Reviews' },
  { value: 'peer', label: 'Peer Reviews' },
  { value: 'hidden', label: 'Hidden Scans' },
  { value: 'topup', label: 'Invoices' },
];

export function CoinLedgerTable() {
  const { ledger, pushToast } = useWorkspace();
  const [filter, setFilter] = useState<LedgerFilter>('all');
  const [expandedTraceId, setExpandedTraceId] = useState<string | null>(null);

  const filteredRows = useMemo(() => {
    if (filter === 'all') return ledger;
    return ledger.filter((row) => row.kind === filter);
  }, [filter, ledger]);

  return (
    <ArchitecturalCard
      as="section"
      aria-label="Coin transaction and review burn ledger"
      className="overflow-hidden flex flex-col"
    >
      <div className="px-5 py-3.5 border-b border-obsidian/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <EyebrowSquare />
          <h2 className="font-title text-title-md text-light-on-surface">
            Coin transaction &amp; review burn ledger
          </h2>
        </div>

        <SlidingTabs
          options={LEDGER_TABS}
          value={filter}
          onChange={setFilter}
          layoutId="ledger-filter-tab"
          ariaLabel="Ledger filter"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-paper border-b border-obsidian/10">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-mono text-mono-2xs text-light-muted">
                Timestamp
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted">
                PR / Event ID
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted">
                Repository
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted">
                Review type
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted text-right"
              >
                Coins
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted text-right"
              >
                Balance
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 font-mono text-mono-2xs text-light-muted text-right"
              >
                Invoice / Trace
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-obsidian/10 font-mono text-mono-xs tabular-nums">
            {filteredRows.map((row) => {
              const isExpanded = expandedTraceId === row.id;
              return (
                <React.Fragment key={row.id}>
                  <motion.tr
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
                    className={cn(
                      'hover:bg-paper transition-colors duration-state-change',
                      row.badgeStyle === 'topup' && 'bg-paper/50'
                    )}
                  >
                    <td className="px-4 py-3 text-light-muted whitespace-nowrap">
                      {row.timestamp}
                    </td>
                    <td className="px-3 py-3 text-light-on-surface whitespace-nowrap">
                      {row.eventId}
                    </td>
                    <td className="px-3 py-3 text-light-on-surface-variant whitespace-nowrap">
                      {row.repository}
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span
                        className={cn(
                          'px-2 py-0.5 rounded-sm text-mono-2xs',
                          row.badgeStyle === 'default' &&
                            'bg-paper border border-obsidian/10 text-light-on-surface',
                          row.badgeStyle === 'gold' &&
                            'bg-gold-wash border border-brand-yellow/50 text-light-on-surface',
                          row.badgeStyle === 'oss' &&
                            'bg-pass-surface border border-pass/20 text-pass-ink',
                          row.badgeStyle === 'muted' &&
                            'bg-paper border border-obsidian/10 text-light-muted',
                          row.badgeStyle === 'topup' && 'bg-obsidian text-brand-yellow'
                        )}
                      >
                        {row.reviewType}
                      </span>
                    </td>
                    <td
                      className={cn(
                        'px-3 py-3 text-right whitespace-nowrap',
                        row.coinsDelta > 0
                          ? 'text-pass-ink'
                          : row.coinsDelta === 0
                          ? 'text-pass-ink'
                          : 'text-light-on-surface'
                      )}
                    >
                      {row.coinsDelta > 0
                        ? `+${row.coinsDelta.toFixed(1)}`
                        : row.coinsDelta.toFixed(1)}
                    </td>
                    <td className="px-3 py-3 text-right text-light-muted whitespace-nowrap">
                      {row.balanceAfter.toFixed(1)}
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      {row.invoiceId ? (
                        <button
                          type="button"
                          onClick={() =>
                            pushToast(
                              `Downloaded ${row.invoiceId}`,
                              `${row.repository} · Receipt PDF ready`
                            )
                          }
                          className="inline-flex items-center gap-1 text-mono-2xs text-light-on-surface hover:underline"
                        >
                          <FileText className="w-3 h-3 stroke-[1.5]" />
                          <span>{row.invoiceId}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedTraceId(isExpanded ? null : row.id)
                          }
                          className="text-mono-2xs text-light-on-surface hover:underline"
                        >
                          {isExpanded ? 'Hide ↑' : 'Trace →'}
                        </button>
                      )}
                    </td>
                  </motion.tr>

                  <AnimatePresence initial={false}>
                    {isExpanded && row.traceSummary && (
                      <tr>
                        <td colSpan={7} className="p-0 bg-paper/70">
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18, ease: ARCHITECTURAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 py-2.5 border-t border-obsidian/5 flex flex-wrap items-center justify-between gap-2 text-mono-2xs">
                              <span className="text-light-on-surface-variant">
                                <span className="text-light-on-surface font-medium mr-2">
                                  Metering trace · {row.eventId}:
                                </span>
                                {row.traceSummary}
                              </span>
                              <span className="text-pass-ink">0B code retained</span>
                            </div>
                          </motion.div>
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Signature 4px 4-Segment Brand Hairline */}
      <BrandHairline />
    </ArchitecturalCard>
  );
}
