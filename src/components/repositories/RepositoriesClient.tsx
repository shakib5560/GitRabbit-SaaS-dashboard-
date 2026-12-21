'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import type { GitProvider } from '@/lib/mock-data';
import { ARCHITECTURAL_EASE } from '@/lib/motion';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { TactileButton } from '@/components/ui/TactileButton';

export type ProviderFilter = 'all' | GitProvider;

export function RepositoriesClient() {
  const searchParams = useSearchParams();
  const {
    repos,
    toggleRepoFlag,
    addRepository,
    selectedYamlRepo,
    setSelectedYamlRepo,
    pushToast,
  } = useWorkspace();

  const [providerFilter, setProviderFilter] = useState<ProviderFilter>('all');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sshUrl, setSshUrl] = useState('ssh://git@git.acme.internal/platform/core.git');
  const [secret, setSecret] = useState('whsec_9a8f2c...42c1');

  useEffect(() => {
    if (searchParams.get('connect') === 'generic') {
      setDrawerOpen(true);
    }
  }, [searchParams]);

  const providerTabs: Array<{ value: ProviderFilter; label: string }> = [
    { value: 'all', label: `All (${14 + Math.max(0, repos.length - 4)})` },
    { value: 'github', label: 'GitHub (8)' },
    { value: 'gitlab', label: 'GitLab (3)' },
    { value: 'bitbucket', label: 'Bitbucket (2)' },
    { value: 'generic', label: 'Generic Git / SSH (1)' },
  ];

  const handleConnectGeneric = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sshUrl.trim()) return;
    addRepository({ name: sshUrl, provider: 'generic' });
    setDrawerOpen(false);
  };

  return (
    <>
      {/* 1. TOP GIT PROVIDER FILTER & CONNECTION STRIP */}
      <ArchitecturalCard
        as="section"
        aria-label="Git providers and connection controls"
        className="p-4 flex flex-col gap-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SlidingTabs
            options={providerTabs}
            value={providerFilter}
            onChange={setProviderFilter}
            layoutId="repo-provider-filter-tab"
            ariaLabel="Git provider filter"
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-pass-surface text-pass-ink border border-pass/20 font-mono text-mono-2xs whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-pass" />
              <span>Webhooks healthy · 100%</span>
            </span>
            <TactileButton
              variant="primary"
              size="sm"
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <Plus className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Connect Git repository</span>
            </TactileButton>
          </div>
        </div>

        {/* Generic Git / SSH Quick-Connect Drawer */}
        <AnimatePresence initial={false}>
          {drawerOpen && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
              onSubmit={handleConnectGeneric}
              className="overflow-hidden"
            >
              <div className="rounded-lg bg-paper border border-obsidian/15 p-3.5 flex flex-wrap items-end gap-3 mt-1">
                <div className="flex-1 min-w-[240px] flex flex-col gap-1">
                  <label
                    htmlFor="generic-git-url"
                    className="font-mono text-mono-2xs text-light-muted"
                  >
                    Generic Git / SSH Remote URL
                  </label>
                  <input
                    id="generic-git-url"
                    type="text"
                    value={sshUrl}
                    onChange={(e) => setSshUrl(e.target.value)}
                    className="h-9 rounded bg-light-surface border border-obsidian/15 font-mono text-mono-xs text-light-on-surface px-3 focus:border-obsidian focus:ring-0"
                  />
                </div>
                <div className="w-full sm:w-[220px] flex flex-col gap-1">
                  <label
                    htmlFor="generic-webhook-secret"
                    className="font-mono text-mono-2xs text-light-muted"
                  >
                    Webhook HMAC Secret
                  </label>
                  <input
                    id="generic-webhook-secret"
                    type="text"
                    value={secret}
                    onChange={(e) => setSecret(e.target.value)}
                    className="h-9 rounded bg-light-surface border border-obsidian/15 font-mono text-mono-xs text-light-on-surface px-3 focus:border-obsidian focus:ring-0"
                  />
                </div>
                <TactileButton variant="obsidian" size="sm" type="submit" className="h-9 px-3.5">
                  Verify &amp; connect
                </TactileButton>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </ArchitecturalCard>

      {/* 2. CONNECTED REPOSITORIES TABLE */}
      <RepositoriesTable
        repos={repos}
        providerFilter={providerFilter}
        onToggleFlag={toggleRepoFlag}
        onConfigure={(shortName) => {
          setSelectedYamlRepo(shortName);
          document.getElementById('yaml-workbench')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 3. INTERACTIVE .gitrabbit.yaml RULES WORKBENCH */}
      <YamlWorkbench
        targetRepo={selectedYamlRepo}
        onValidate={() =>
          pushToast('YAML schema valid', `.gitrabbit.yaml · ${selectedYamlRepo} passed 0 errors`)
        }
        onCommit={() =>
          pushToast(
            `Committed to acme/${selectedYamlRepo}`,
            'Pushed .gitrabbit.yaml rules to default branch'
          )
        }
      />
    </>
  );
}

import { RepositoriesTable } from './RepositoriesTable';
import { YamlWorkbench } from './YamlWorkbench';
