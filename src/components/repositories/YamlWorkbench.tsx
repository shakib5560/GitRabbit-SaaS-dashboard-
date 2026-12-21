'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { YAML_SNIPPETS, type YamlSectionKey } from '@/lib/mock-data';
import { ARCHITECTURAL_EASE, TRANSITION_SURFACE } from '@/lib/motion';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { BrandHairline, EyebrowSquare } from '@/components/ui/BrandHairline';
import { CopyCodeButton } from '@/components/ui/CopyCodeButton';
import { TactileButton } from '@/components/ui/TactileButton';
import { cn } from '@/lib/utils';

const YAML_TABS: Array<{ key: YamlSectionKey; title: string; subtitle: string }> = [
  {
    key: 'learnings',
    title: 'GitRabbit learnings',
    subtitle: '24 captured team conventions',
  },
  {
    key: 'paths',
    title: 'Path & AST rules',
    subtitle: 'src/billing/**, auth/**',
  },
  {
    key: 'agents',
    title: 'Coding agent guidelines',
    subtitle: 'cursor-agent, claude-code, devin',
  },
  {
    key: 'sast',
    title: '40+ SAST & linters',
    subtitle: 'Semgrep, ESLint, Gitleaks, Trivy',
  },
];

interface YamlWorkbenchProps {
  targetRepo: string;
  onValidate: () => void;
  onCommit: () => void;
}

export function YamlWorkbench({ targetRepo, onValidate, onCommit }: YamlWorkbenchProps) {
  const [activeTab, setActiveTab] = useState<YamlSectionKey>('learnings');
  const [lastSynced, setLastSynced] = useState('18m ago by r.kapoor');
  const [validatedPulse, setValidatedPulse] = useState(false);

  const lines = YAML_SNIPPETS[activeTab];

  const handleValidate = () => {
    setValidatedPulse(true);
    onValidate();
    window.setTimeout(() => setValidatedPulse(false), 1400);
  };

  const handleCommit = () => {
    setLastSynced('Just now by a.morgan');
    onCommit();
  };

  return (
    <ArchitecturalCard
      id="yaml-workbench"
      as="section"
      aria-label=".gitrabbit.yaml rules workbench"
      className="overflow-hidden flex flex-col scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Column (~36% / 4 cols): Selectable Rule Tabs */}
        <div className="lg:col-span-4 bg-paper border-b lg:border-b-0 lg:border-r border-obsidian/10 p-4 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <EyebrowSquare />
              <h2 className="font-title text-title-md text-light-on-surface">
                .gitrabbit.yaml Workbench
              </h2>
            </div>

            <div role="tablist" aria-label="YAML configuration sections" className="flex flex-col gap-2">
              {YAML_TABS.map((tab) => {
                const isActive = tab.key === activeTab;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.key)}
                    className={cn(
                      'relative text-left p-3 rounded-lg border transition-colors duration-state-change overflow-hidden',
                      isActive
                        ? 'bg-light-surface border-obsidian/10'
                        : 'bg-paper hover:bg-paper-hover border-obsidian/10'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="yaml-active-rail"
                        transition={TRANSITION_SURFACE}
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand-yellow"
                      />
                    )}
                    <div className="font-label text-label-sm text-light-on-surface">
                      {tab.title}
                    </div>
                    <div className="font-mono text-mono-2xs text-light-muted mt-0.5">
                      {tab.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="font-mono text-mono-2xs text-light-muted pt-2 border-t border-obsidian/10">
            Target repo:{' '}
            <span className="text-light-on-surface">acme/{targetRepo}</span>
          </div>
        </div>

        {/* Right Column (~64% / 8 cols): Matte Obsidian YAML Editor */}
        <div className="lg:col-span-8 bg-obsidian text-on-obsidian flex flex-col justify-between">
          <div className="bg-obsidian-elevated px-4 py-2.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-mono-xs text-on-obsidian">
              .gitrabbit.yaml · {targetRepo}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm font-mono text-mono-2xs transition-colors',
                  validatedPulse
                    ? 'bg-pass-dark/25 text-pass-dark-ink'
                    : 'bg-pass-dark/15 text-pass-dark-ink'
                )}
              >
                <Check className="w-3 h-3 stroke-[1.5]" />
                <span>{validatedPulse ? 'Schema verified' : 'Valid YAML'}</span>
              </span>
              <CopyCodeButton
                label={`.gitrabbit.yaml (${targetRepo})`}
                text={lines
                  .map((l) => `${l.key}${l.value ? ` ${l.value}` : ''}${l.comment ? ` ${l.comment}` : ''}`)
                  .join('\n')}
              />
            </div>
          </div>

          <div className="bg-obsidian-well p-4 font-mono text-mono-xs leading-relaxed overflow-x-auto flex-1 min-h-[248px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
              >
                {lines.map((line, i) => (
                  <div key={`${activeTab}-${i}`} className="flex gap-4 whitespace-pre">
                    <span className="w-5 text-right text-on-obsidian-muted select-none tabular-nums shrink-0">
                      {i + 1}
                    </span>
                    <span>
                      <span className="text-brand-yellow">{line.key}</span>
                      {line.value && (
                        <>
                          {' '}
                          <span className="text-pass-dark-ink">{line.value}</span>
                        </>
                      )}
                      {line.comment && (
                        <>
                          {' '}
                          <span className="text-on-obsidian-muted">{line.comment}</span>
                        </>
                      )}
                    </span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="bg-obsidian-elevated px-4 py-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-mono-2xs text-on-obsidian-muted">
              Last synced: {lastSynced}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleValidate}
                className="px-3 py-1.5 rounded bg-obsidian hover:bg-obsidian-hover text-on-obsidian border border-white/15 font-label text-label-sm transition-colors duration-state-change"
              >
                Validate YAML
              </button>
              <TactileButton variant="primary" size="sm" onClick={handleCommit}>
                Commit to repo
              </TactileButton>
            </div>
          </div>
        </div>
      </div>

      {/* Signature 4px 4-Segment Brand Hairline */}
      <BrandHairline />
    </ArchitecturalCard>
  );
}
