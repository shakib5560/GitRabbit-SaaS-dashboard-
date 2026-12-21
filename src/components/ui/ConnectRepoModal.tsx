'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import type { GitProvider } from '@/lib/mock-data';
import { ARCHITECTURAL_EASE } from '@/lib/motion';
import { EyebrowSquare } from './BrandHairline';
import { ProviderIcon } from './ProviderIcon';
import { TactileButton } from './TactileButton';
import { cn } from '@/lib/utils';

const PROVIDER_OPTIONS: Array<{ id: GitProvider; label: string; placeholder: string }> = [
  { id: 'github', label: 'GitHub', placeholder: 'acme/payments-worker' },
  { id: 'gitlab', label: 'GitLab', placeholder: 'acme/identity-api' },
  { id: 'bitbucket', label: 'Bitbucket', placeholder: 'acme/checkout-ui' },
  {
    id: 'generic',
    label: 'Generic Git',
    placeholder: 'ssh://git@git.acme.internal/platform/core.git',
  },
];

export function ConnectRepoModal() {
  const { connectModalOpen, setConnectModalOpen, addRepository } = useWorkspace();
  const [provider, setProvider] = useState<GitProvider>('github');
  const [repoName, setRepoName] = useState('acme/payments-worker');
  const [isOss, setIsOss] = useState(false);

  const selectedMeta = PROVIDER_OPTIONS.find((p) => p.id === provider) ?? PROVIDER_OPTIONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoName.trim()) return;
    addRepository({ name: repoName, provider, isOss });
    setConnectModalOpen(false);
    setRepoName('');
    setIsOss(false);
  };

  return (
    <AnimatePresence>
      {connectModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14, ease: ARCHITECTURAL_EASE }}
          className="fixed inset-0 z-50 bg-obsidian/35 flex items-center justify-center px-4"
          onClick={() => setConnectModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Connect repository"
            className="w-full max-w-[480px] bg-light-surface rounded-xl border border-obsidian/20 shadow-arch-hover overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-obsidian/10 flex items-center justify-between bg-paper">
              <div className="flex items-center gap-2">
                <EyebrowSquare />
                <h2 className="font-title text-title-md text-light-on-surface">
                  Connect repository
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setConnectModalOpen(false)}
                aria-label="Close modal"
                className="p-1 rounded text-light-muted hover:text-light-on-surface hover:bg-paper-hover transition-colors"
              >
                <X className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-2xs text-light-muted">Git provider</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PROVIDER_OPTIONS.map((opt) => {
                    const active = opt.id === provider;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setProvider(opt.id);
                          setRepoName(opt.placeholder);
                        }}
                        className={cn(
                          'flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border font-label text-label-sm transition-colors duration-state-change',
                          active
                            ? 'bg-gold-wash border-brand-yellow text-light-on-surface'
                            : 'bg-paper hover:bg-paper-hover border-obsidian/10 text-light-on-surface-variant'
                        )}
                      >
                        <ProviderIcon provider={opt.id} />
                        <span className="truncate">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="connect-repo-input"
                  className="font-mono text-mono-2xs text-light-muted"
                >
                  {provider === 'generic' ? 'SSH Remote URL' : 'Repository slug'}
                </label>
                <input
                  id="connect-repo-input"
                  type="text"
                  value={repoName}
                  onChange={(e) => setRepoName(e.target.value)}
                  placeholder={selectedMeta.placeholder}
                  className="h-9 rounded bg-paper border border-obsidian/15 font-mono text-mono-xs text-light-on-surface px-3 focus:border-obsidian focus:ring-0"
                />
              </div>

              <label className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-paper border border-obsidian/10 cursor-pointer">
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Public open-source repository
                  </span>
                  <span className="font-mono text-mono-2xs text-pass-ink">
                    Metered at 0.0 Rabbit Coins forever
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={isOss}
                  onChange={(e) => setIsOss(e.target.checked)}
                  className="rounded border-obsidian/30 text-obsidian focus:ring-obsidian"
                />
              </label>

              <div className="flex items-center justify-between pt-2 border-t border-obsidian/10">
                <span className="inline-flex items-center gap-1.5 font-mono text-mono-2xs text-light-muted">
                  <Check className="w-3 h-3 text-pass-ink stroke-[1.5]" />
                  <span>Zero-retention AST indexing</span>
                </span>
                <div className="flex items-center gap-2">
                  <TactileButton
                    variant="secondary"
                    size="sm"
                    onClick={() => setConnectModalOpen(false)}
                  >
                    Cancel
                  </TactileButton>
                  <TactileButton variant="primary" size="sm" type="submit">
                    Verify &amp; connect
                  </TactileButton>
                </div>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
