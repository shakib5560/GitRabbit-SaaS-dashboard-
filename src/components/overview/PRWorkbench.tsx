'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Check, Send } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { ARCHITECTURAL_EASE } from '@/lib/motion';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { ArchitecturalSpinner, BrandHairline } from '@/components/ui/BrandHairline';
import { CopyCodeButton } from '@/components/ui/CopyCodeButton';
import { ProviderIcon } from '@/components/ui/ProviderIcon';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { cn } from '@/lib/utils';

type PrFilter = 'all' | 'action' | 'drift' | 'peer' | 'hidden';

const FILTER_OPTIONS: Array<{ value: PrFilter; label: string }> = [
  { value: 'all', label: 'All reviews' },
  { value: 'action', label: 'Needs action' },
  { value: 'drift', label: 'Spec drift' },
  { value: 'peer', label: 'Peer reviews' },
  { value: 'hidden', label: 'Background scans' },
];

export function PRWorkbench() {
  const searchParams = useSearchParams();
  const { prReviews, appliedPatches, applyPatch } = useWorkspace();

  const [filter, setFilter] = useState<PrFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(prReviews[0].id);
  const [askOpen, setAskOpen] = useState(false);
  const [askInput, setAskInput] = useState('');
  const [askAnswered, setAskAnswered] = useState<Record<string, boolean>>({});

  // Sync with query params (?filter=drift or ?pr=mr-109)
  useEffect(() => {
    const qFilter = searchParams.get('filter') as PrFilter | null;
    if (qFilter && ['all', 'action', 'drift', 'peer', 'hidden'].includes(qFilter)) {
      setFilter(qFilter);
    }
    const qPr = searchParams.get('pr');
    if (qPr && prReviews.some((r) => r.id === qPr)) {
      setSelectedId(qPr);
    }
  }, [searchParams, prReviews]);

  const filteredReviews = useMemo(() => {
    if (filter === 'all') return prReviews;
    return prReviews.filter((r) => r.categories.includes(filter));
  }, [filter, prReviews]);

  const activePr = useMemo(() => {
    return (
      filteredReviews.find((r) => r.id === selectedId) ??
      prReviews.find((r) => r.id === selectedId) ??
      filteredReviews[0] ??
      prReviews[0]
    );
  }, [filteredReviews, prReviews, selectedId]);

  const isPatched = Boolean(appliedPatches[activePr.id]);
  const hasAnswer = Boolean(askAnswered[activePr.id]);

  // Reset inline ask panel when switching PRs
  useEffect(() => {
    setAskOpen(false);
    setAskInput('');
  }, [activePr.id]);

  // Keyboard shortcut: ⌘↵ / Ctrl+↵ to apply 1-click patch
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !isPatched) {
        const target = e.target as HTMLElement | null;
        if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') return;
        e.preventDefault();
        applyPatch(activePr.id, activePr.ref, activePr.patchSummary);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePr, isPatched, applyPatch]);

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!askInput.trim()) return;
    setAskAnswered((prev) => ({ ...prev, [activePr.id]: true }));
    setAskInput('');
  };

  return (
    <ArchitecturalCard
      id="pr-workbench"
      className="lg:col-span-8 overflow-hidden flex flex-col scroll-mt-20"
    >
      {/* Workbench Header & Filter Tabs */}
      <div className="px-5 py-3.5 border-b border-obsidian/10 flex flex-wrap items-center justify-between gap-3">
        <SlidingTabs
          options={FILTER_OPTIONS}
          value={filter}
          onChange={setFilter}
          layoutId="pr-queue-filter-tab"
          ariaLabel="Review queue filter"
        />

        {/* Live Reviewing Status Pill */}
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-gold-wash border border-brand-yellow/50">
          <ArchitecturalSpinner />
          <span className="font-mono text-mono-2xs text-light-on-surface tabular-nums whitespace-nowrap">
            Live reviewing: PR #421 · Indexing AST · 14s
          </span>
        </div>
      </div>

      {/* Pull Request Review Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-paper border-b border-obsidian/10">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-mono text-mono-2xs text-light-muted">
                PR &amp; Title
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted">
                Author / Type
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted">
                Findings
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted">
                Spec verdict
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 font-mono text-mono-2xs text-light-muted text-right"
              >
                Meter / Time
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-obsidian/10">
            {filteredReviews.map((pr) => {
              const selected = pr.id === activePr.id;
              return (
                <motion.tr
                  key={pr.id}
                  layout="position"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
                  onClick={() => setSelectedId(pr.id)}
                  className={cn(
                    'transition-colors duration-state-change cursor-pointer',
                    selected
                      ? 'bg-paper/80 shadow-[inset_3px_0_0_#F5C518]'
                      : 'hover:bg-paper'
                  )}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          'font-mono text-mono-2xs px-1.5 py-0.5 rounded-sm shrink-0 mt-0.5 border',
                          pr.priority === 'P0' &&
                            'bg-brand-yellow text-on-brand-yellow border-obsidian-solid',
                          pr.priority === 'P1' &&
                            'bg-paper border-obsidian/15 text-light-on-surface',
                          pr.priority === 'P2' &&
                            'bg-paper border-obsidian/15 text-light-muted'
                        )}
                      >
                        {pr.priority}
                      </span>
                      <div className="flex flex-col">
                        <span
                          className={cn(
                            'font-label text-label-md text-light-on-surface transition-colors',
                            selected && 'font-semibold'
                          )}
                        >
                          {pr.title}
                        </span>
                        <span className="flex items-center gap-1.5 font-mono text-mono-2xs text-light-muted mt-0.5">
                          <ProviderIcon provider={pr.provider} className="w-3 h-3" />
                          <span>
                            {pr.ref} · {pr.repo}
                          </span>
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="inline-flex items-center gap-1 font-mono text-mono-2xs text-light-on-surface">
                        {pr.isAgent && (
                          <Bot className="w-3 h-3 text-warning-ink stroke-[1.5] shrink-0" />
                        )}
                        <span>{pr.author}</span>
                      </span>
                      <span className="font-mono text-mono-2xs text-light-muted">
                        {pr.reviewType}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 font-mono text-mono-2xs tabular-nums whitespace-nowrap',
                        pr.findingsTone === 'warning' && 'text-light-on-surface',
                        pr.findingsTone === 'critical' && 'text-critical-ink',
                        pr.findingsTone === 'live' && 'text-light-muted',
                        pr.findingsTone === 'pass' && 'text-light-on-surface-variant'
                      )}
                    >
                      <span
                        className={cn(
                          'w-1.5 h-1.5 rounded-full shrink-0',
                          pr.findingsTone === 'warning' && 'bg-warning',
                          pr.findingsTone === 'critical' && 'bg-critical',
                          pr.findingsTone === 'live' && 'bg-brand-yellow',
                          pr.findingsTone === 'pass' && 'bg-pass'
                        )}
                      />
                      <span>{pr.findingsLabel}</span>
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={cn(
                        'inline-flex items-center px-2 py-0.5 rounded-md border font-mono text-mono-2xs whitespace-nowrap',
                        pr.specTone === 'aligned'
                          ? 'bg-pass-surface text-pass-ink border-pass/20'
                          : 'bg-gold-wash text-warning-ink border-brand-yellow/50'
                      )}
                    >
                      {pr.specVerdict}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex flex-col items-end font-mono text-mono-2xs tabular-nums whitespace-nowrap">
                      <span
                        className={cn(
                          pr.meterTone === 'oss' ? 'text-pass-ink' : 'text-light-on-surface'
                        )}
                      >
                        {pr.meterLabel}
                      </span>
                      <span className="text-light-muted">{pr.duration}</span>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Expanded Inline Preview Drawer */}
      <div className="border-t border-obsidian/10 p-4 dot-grid-backdrop bg-paper/50">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activePr.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: ARCHITECTURAL_EASE }}
            className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch"
          >
            {/* Matte Obsidian Code Diff Well */}
            <div className="xl:col-span-6 rounded-lg bg-obsidian border border-white/10 overflow-hidden flex flex-col">
              <div className="bg-obsidian-elevated px-3.5 py-2 border-b border-white/10 flex items-center justify-between gap-2">
                <span className="font-mono text-mono-xs text-on-obsidian truncate">
                  {activePr.diffFile}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-mono-2xs text-pass-dark-ink tabular-nums whitespace-nowrap">
                    +{activePr.additions}{' '}
                    <span className="text-critical-dark-ink">-{activePr.deletions}</span>
                  </span>
                  <CopyCodeButton
                    label={activePr.diffFile}
                    text={activePr.diffLines.map((l) => l.content).join('\n')}
                  />
                </div>
              </div>
              <div className="bg-obsidian-well p-3 font-mono text-mono-2xs leading-relaxed overflow-x-auto flex-1">
                {activePr.diffLines.map((line, i) => (
                  <div
                    key={`${activePr.id}-l-${i}`}
                    className={cn(
                      'flex gap-3 px-2 py-0.5 rounded-sm whitespace-pre',
                      line.type === 'context' && 'text-on-obsidian-muted',
                      line.type === 'del' && 'bg-critical-dark/15 text-critical-dark-ink',
                      line.type === 'add' && 'bg-pass-dark/15 text-pass-dark-ink'
                    )}
                  >
                    <span className="w-6 text-right select-none tabular-nums opacity-80 shrink-0">
                      {line.lineNo}
                    </span>
                    <span>{line.content}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Warm Paper GitRabbit Inline Review Callout */}
            <div className="xl:col-span-6 rounded-lg bg-paper border border-obsidian/10 border-l-[3px] border-l-brand-yellow p-3.5 flex flex-col justify-between gap-3">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <img
                      src="/rabbit-favicon.png"
                      alt="GitRabbit bot"
                      className="w-5 h-5 pixelated object-contain"
                    />
                    <span className="font-label text-label-sm text-light-on-surface">
                      @gitrabbit
                    </span>
                    <span
                      className={cn(
                        'font-mono text-mono-2xs px-1.5 py-0.5 rounded-sm border',
                        activePr.botSeverity === 'Critical'
                          ? 'bg-critical-surface border-critical/25 text-critical-ink'
                          : 'bg-gold-wash border-brand-yellow/50 text-light-on-surface'
                      )}
                    >
                      {activePr.botSeverity}
                    </span>
                  </div>
                  <span className="font-mono text-mono-2xs text-light-muted">
                    {activePr.specId}
                  </span>
                </div>

                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {activePr.calloutText}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {activePr.calloutMeta.map((chip, idx) => (
                    <span
                      key={chip}
                      className={cn(
                        'font-mono text-mono-2xs px-2 py-0.5 rounded-sm',
                        idx === 0
                          ? 'bg-light-surface border border-obsidian/10 text-light-on-surface-variant'
                          : activePr.specTone === 'drift'
                          ? 'bg-gold-wash border border-brand-yellow/50 text-warning-ink'
                          : 'bg-pass-surface text-pass-ink'
                      )}
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                {/* Inline Ask @gitrabbit response */}
                <AnimatePresence>
                  {hasAnswer && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.18, ease: ARCHITECTURAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-1 p-2.5 rounded-md bg-light-surface border border-obsidian/10 font-body text-body-sm text-light-on-surface-variant">
                        <span className="font-mono text-mono-2xs text-light-on-surface mr-1.5">
                          @gitrabbit:
                        </span>
                        {activePr.askReply}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {askOpen && (
                    <motion.form
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.18, ease: ARCHITECTURAL_EASE }}
                      onSubmit={handleAskSubmit}
                      className="overflow-hidden pt-1"
                    >
                      <div className="flex items-center gap-1.5">
                        <input
                          autoFocus
                          type="text"
                          value={askInput}
                          onChange={(e) => setAskInput(e.target.value)}
                          placeholder="Ask @gitrabbit about callers, edge cases..."
                          className="flex-1 h-8 rounded bg-light-surface border border-obsidian/15 px-2.5 font-body text-body-sm text-light-on-surface placeholder:text-light-muted focus:border-obsidian focus:ring-0"
                        />
                        <button
                          type="submit"
                          aria-label="Send question"
                          className="h-8 px-2.5 rounded bg-obsidian hover:bg-obsidian-hover text-light-on-primary dark:bg-[#EFECE6] dark:hover:bg-white dark:text-[#141413] inline-flex items-center justify-center transition-colors"
                        >
                          <Send className="w-3.5 h-3.5 stroke-[1.5]" />
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  disabled={isPatched}
                  onClick={() => applyPatch(activePr.id, activePr.ref, activePr.patchSummary)}
                  className={cn(
                    'px-3 py-1.5 rounded font-label text-label-sm transition-[background-color,transform] duration-state-change active:translate-y-[1px] inline-flex items-center justify-center gap-1.5 whitespace-nowrap',
                    isPatched
                      ? 'bg-pass-surface text-pass-ink border border-pass/25 cursor-default'
                      : 'bg-obsidian hover:bg-obsidian-hover text-light-on-primary dark:bg-[#EFECE6] dark:hover:bg-white dark:text-[#141413]'
                  )}
                >
                  {isPatched ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[1.5]" />
                      <span>Patch applied</span>
                    </>
                  ) : (
                    <>
                      <span>Apply 1-click patch</span>
                      <kbd className="font-mono text-mono-2xs text-on-obsidian-muted dark:text-[#6F6D66]">⌘↵</kbd>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setAskOpen((prev) => !prev)}
                  className="px-3 py-1.5 rounded bg-light-surface hover:bg-paper-hover text-light-on-surface border border-obsidian/15 font-label text-label-sm transition-colors duration-state-change whitespace-nowrap"
                >
                  Ask @gitrabbit
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Signature 4px 4-Segment Brand Hairline */}
      <BrandHairline />
    </ArchitecturalCard>
  );
}
