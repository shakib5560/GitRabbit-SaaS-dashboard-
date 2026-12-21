'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, X } from 'lucide-react';
import { useTheme, type ThemePreference } from '@/context/ThemeContext';
import { useWorkspace, type ReviewProfile } from '@/context/WorkspaceContext';
import { ARCHITECTURAL_EASE } from '@/lib/motion';
import { EyebrowSquare } from './BrandHairline';
import { SlidingTabs } from './SlidingTabs';

const PROFILE_OPTIONS: Array<{ value: ReviewProfile; label: string }> = [
  { value: 'balanced', label: 'Balanced' },
  { value: 'assertive', label: 'Assertive' },
  { value: 'strict', label: 'Strict' },
];

const THEME_OPTIONS: Array<{ value: ThemePreference; label: string }> = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

const SHORTCUTS = [
  { keys: '⌘K', label: 'Open command palette' },
  { keys: '⌘↵', label: 'Apply 1-click patch' },
  { keys: 'G O', label: 'Go to Overview' },
  { keys: 'G R', label: 'Go to Repositories & Git' },
  { keys: 'G T', label: 'Go to Team & Roles' },
  { keys: 'G B', label: 'Go to Rabbit Coins & Billing' },
];

export function WorkspaceSettingsDrawer() {
  const { preference, resolvedTheme, setPreference } = useTheme();
  const { settingsOpen, setSettingsOpen, workspace, reviewProfile, setReviewProfile } =
    useWorkspace();

  return (
    <AnimatePresence>
      {settingsOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
          className="fixed inset-0 z-50 bg-obsidian/35 flex justify-end"
          onClick={() => setSettingsOpen(false)}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Workspace settings"
            className="w-full max-w-[400px] h-full bg-light-surface border-l border-obsidian/15 shadow-arch-hover flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-obsidian/10 bg-paper flex items-center justify-between shrink-0">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <EyebrowSquare />
                  <h2 className="font-title text-title-md text-light-on-surface">
                    Workspace settings
                  </h2>
                </div>
                <span className="font-mono text-mono-2xs text-light-muted">
                  {workspace.name} · {workspace.plan}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close workspace settings"
                className="p-1.5 rounded text-light-muted hover:text-light-on-surface hover:bg-paper-hover transition-colors"
              >
                <X className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain p-5 flex flex-col gap-5">
              {/* Appearance */}
              <div className="rounded-xl bg-paper border border-obsidian/10 p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Appearance
                  </span>
                  <span className="font-mono text-mono-2xs px-1.5 py-0.5 rounded-sm bg-gold-wash border border-brand-yellow/50 text-light-on-surface">
                    {preference === 'system' ? `auto · ${resolvedTheme}` : preference}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {preference === 'system'
                    ? 'Following browser preference automatically.'
                    : preference === 'light'
                    ? 'Light mode (default).'
                    : 'Dark mode.'}
                </p>
                <SlidingTabs
                  options={THEME_OPTIONS}
                  value={preference}
                  onChange={(pref) => setPreference(pref)}
                  layoutId="settings-theme-preference"
                  ariaLabel="Appearance mode"
                  className="w-full justify-between"
                />
              </div>

              {/* Review Profile */}
              <div className="rounded-xl bg-paper border border-obsidian/10 p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Default AI Review Profile
                  </span>
                  <span className="font-mono text-mono-2xs px-1.5 py-0.5 rounded-sm bg-gold-wash border border-brand-yellow/50 text-light-on-surface">
                    {reviewProfile}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Controls review assertiveness and AST depth synced into{' '}
                  <span className="font-mono text-mono-xs text-light-on-surface">
                    .gitrabbit.yaml
                  </span>{' '}
                  previews across the workspace.
                </p>
                <SlidingTabs
                  options={PROFILE_OPTIONS}
                  value={reviewProfile}
                  onChange={setReviewProfile}
                  layoutId="settings-review-profile"
                  ariaLabel="Default AI Review Profile"
                  className="w-full justify-between"
                />
              </div>

              {/* Zero-Retention Telemetry Card */}
              <div className="rounded-xl bg-obsidian text-on-obsidian border border-white/10 p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-pass-dark shrink-0 stroke-[1.5]" />
                    <span className="font-label text-label-sm text-on-obsidian">
                      Zero-retention posture
                    </span>
                  </div>
                  <span className="font-mono text-[11px] leading-[14px] text-pass-dark-ink">
                    Verified
                  </span>
                </div>
                <p className="font-mono text-mono-2xs text-on-obsidian-body">
                  0B code retained · Ephemeral AST containers
                </p>
                <p className="font-body text-body-sm text-on-obsidian-muted">
                  Repository diffs are analyzed strictly in memory and wiped immediately after
                  posting findings and 1-click patch suggestions.
                </p>
              </div>

              {/* Keyboard Shortcuts Reference */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <EyebrowSquare />
                  <h3 className="font-label text-label-sm text-light-on-surface">
                    Keyboard shortcuts
                  </h3>
                </div>
                <ul className="rounded-xl bg-paper border border-obsidian/10 divide-y divide-obsidian/10">
                  {SHORTCUTS.map((item) => (
                    <li
                      key={item.keys}
                      className="px-3.5 py-2.5 flex items-center justify-between gap-3"
                    >
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {item.label}
                      </span>
                      <kbd className="font-mono text-mono-2xs px-1.5 py-0.5 rounded-sm bg-light-surface border border-obsidian/15 text-light-on-surface shrink-0">
                        {item.keys}
                      </kbd>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
