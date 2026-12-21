'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { RepositoryRecord } from '@/lib/mock-data';
import { ARCHITECTURAL_EASE } from '@/lib/motion';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { ArchitecturalSwitch } from '@/components/ui/ArchitecturalSwitch';
import { ArchitecturalSpinner } from '@/components/ui/BrandHairline';
import { ProviderIcon } from '@/components/ui/ProviderIcon';
import type { ProviderFilter } from './RepositoriesClient';

interface RepositoriesTableProps {
  repos: RepositoryRecord[];
  providerFilter: ProviderFilter;
  onToggleFlag: (id: string, flag: 'autoPr' | 'hiddenScans' | 'specCheck') => void;
  onConfigure: (shortName: string) => void;
}

export function RepositoriesTable({
  repos,
  providerFilter,
  onToggleFlag,
  onConfigure,
}: RepositoriesTableProps) {
  const filtered =
    providerFilter === 'all'
      ? repos
      : repos.filter((repo) => repo.provider === providerFilter);

  return (
    <ArchitecturalCard
      as="section"
      aria-label="Connected repositories"
      className="overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-paper border-b border-obsidian/10">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-mono text-mono-2xs text-light-muted">
                Repository
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted">
                Provider
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted">
                AST Code Graph
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted">
                Auto PR
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted">
                Hidden Scans
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted">
                Spec Check
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted text-right"
              >
                Reviews
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 font-mono text-mono-2xs text-light-muted text-right"
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-obsidian/10">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-8 text-center font-mono text-mono-xs text-light-muted"
                >
                  No repositories listed in this preview filter. Connect one above.
                </td>
              </tr>
            ) : (
              filtered.map((repo) => (
                <motion.tr
                  key={repo.id}
                  layout="position"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
                  className="hover:bg-paper transition-colors duration-state-change"
                >
                  <td className="px-4 py-3 font-mono text-mono-xs text-light-on-surface whitespace-nowrap">
                    {repo.name}{' '}
                    {repo.isOss && <span className="text-pass-ink">(OSS)</span>}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 font-mono text-mono-2xs px-2 py-0.5 rounded-sm bg-paper border border-obsidian/10 text-light-on-surface">
                      <ProviderIcon provider={repo.provider} className="w-3 h-3" />
                      {repo.providerLabel}
                    </span>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {repo.indexStatus === 'indexed' ? (
                      <span className="font-mono text-mono-2xs text-pass-ink tabular-nums">
                        {repo.indexDetail}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-mono text-mono-2xs text-warning-ink">
                        <ArchitecturalSpinner className="w-3 h-3" />
                        <span>{repo.indexDetail}</span>
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3">
                    <ArchitecturalSwitch
                      checked={repo.autoPr}
                      onChange={() => onToggleFlag(repo.id, 'autoPr')}
                      ariaLabel={`Toggle Auto PR Review for ${repo.shortName}`}
                    />
                  </td>
                  <td className="px-3 py-3">
                    <ArchitecturalSwitch
                      checked={repo.hiddenScans}
                      onChange={() => onToggleFlag(repo.id, 'hiddenScans')}
                      ariaLabel={`Toggle Hidden Scans for ${repo.shortName}`}
                    />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <ArchitecturalSwitch
                        checked={repo.specCheck}
                        onChange={() => onToggleFlag(repo.id, 'specCheck')}
                        ariaLabel={`Toggle Spec Verification for ${repo.shortName}`}
                      />
                      <span className="font-mono text-mono-2xs text-light-muted">
                        {repo.specProvider}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right font-mono text-mono-xs text-light-on-surface tabular-nums">
                    {repo.reviews}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onConfigure(repo.shortName)}
                      className="px-2.5 py-1 rounded bg-light-surface hover:bg-paper-hover border border-obsidian/15 font-label text-label-sm transition-colors duration-state-change"
                    >
                      Configure
                    </button>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </ArchitecturalCard>
  );
}
