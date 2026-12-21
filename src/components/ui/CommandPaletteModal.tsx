'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Coins,
  FolderGit2,
  GitPullRequest,
  LayoutDashboard,
  Moon,
  Search,
  Settings,
  SlidersHorizontal,
  Sun,
  Users,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useWorkspace } from '@/context/WorkspaceContext';
import { ARCHITECTURAL_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface CommandEntry {
  id: string;
  group: 'Pages' | 'Pull Requests' | 'Repositories' | 'Actions';
  title: string;
  meta: string;
  href?: string;
  shortcut?: string;
  action?: () => void;
  icon: React.ReactNode;
}

export function CommandPaletteModal() {
  const router = useRouter();
  const { resolvedTheme, toggleTheme } = useTheme();
  const {
    commandOpen,
    setCommandOpen,
    setSettingsOpen,
    prReviews,
    repos,
    setSelectedYamlRepo,
  } = useWorkspace();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const allEntries = useMemo<CommandEntry[]>(() => {
    const pages: CommandEntry[] = [
      {
        id: 'pg-overview',
        group: 'Pages',
        title: 'Workspace overview',
        meta: 'Telemetry, active PR queue & diffs',
        href: '/',
        shortcut: 'G O',
        icon: <LayoutDashboard className="w-4 h-4 stroke-[1.5]" />,
      },
      {
        id: 'pg-repos',
        group: 'Pages',
        title: 'Repositories & Git',
        meta: 'Providers, switches & .gitrabbit.yaml',
        href: '/repositories',
        shortcut: 'G R',
        icon: <FolderGit2 className="w-4 h-4 stroke-[1.5]" />,
      },
      {
        id: 'pg-yaml',
        group: 'Pages',
        title: 'AI Rules (.gitrabbit.yaml)',
        meta: 'Edit learnings, AST paths & SAST rules',
        href: '/repositories#yaml-workbench',
        icon: <SlidersHorizontal className="w-4 h-4 stroke-[1.5]" />,
      },
      {
        id: 'pg-team',
        group: 'Pages',
        title: 'Team & Roles',
        meta: 'RBAC, invites & shared Team Learnings',
        href: '/team',
        shortcut: 'G T',
        icon: <Users className="w-4 h-4 stroke-[1.5]" />,
      },
      {
        id: 'pg-billing',
        group: 'Pages',
        title: 'Rabbit Coins & Billing',
        meta: 'Wallet balance, packs & burn ledger',
        href: '/billing',
        shortcut: 'G B',
        icon: <Coins className="w-4 h-4 stroke-[1.5]" />,
      },
      {
        id: 'act-theme',
        group: 'Actions',
        title:
          resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
        meta: 'Toggle architectural editorial theme',
        action: toggleTheme,
        icon:
          resolvedTheme === 'dark' ? (
            <Sun className="w-4 h-4 stroke-[1.5]" />
          ) : (
            <Moon className="w-4 h-4 stroke-[1.5]" />
          ),
      },
      {
        id: 'act-settings',
        group: 'Actions',
        title: 'Workspace settings',
        meta: 'Review profile, zero-retention & shortcuts',
        action: () => setSettingsOpen(true),
        icon: <Settings className="w-4 h-4 stroke-[1.5]" />,
      },
    ];

    const prs: CommandEntry[] = prReviews.map((pr) => ({
      id: `pr-${pr.id}`,
      group: 'Pull Requests',
      title: `${pr.ref} · ${pr.title}`,
      meta: `${pr.repo} · ${pr.specVerdict}`,
      href: `/?pr=${pr.id}`,
      icon: <GitPullRequest className="w-4 h-4 stroke-[1.5]" />,
    }));

    const repoEntries: CommandEntry[] = repos.map((repo) => ({
      id: `rp-${repo.id}`,
      group: 'Repositories',
      title: repo.name,
      meta: `${repo.providerLabel} · ${repo.indexDetail}`,
      href: '/repositories#yaml-workbench',
      icon: <FolderGit2 className="w-4 h-4 stroke-[1.5]" />,
    }));

    return [...pages, ...prs, ...repoEntries];
  }, [prReviews, repos, resolvedTheme, setSettingsOpen, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries;
    return allEntries.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.meta.toLowerCase().includes(q) ||
        entry.group.toLowerCase().includes(q)
    );
  }, [allEntries, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, commandOpen]);

  const handleSelect = (entry: CommandEntry) => {
    setCommandOpen(false);
    setQuery('');
    if (entry.action) {
      entry.action();
      return;
    }
    if (entry.group === 'Repositories') {
      const short = entry.title.split('/').pop();
      if (short) setSelectedYamlRepo(short);
    }
    if (entry.href) {
      router.push(entry.href);
    }
  };

  useEffect(() => {
    if (!commandOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        handleSelect(filtered[activeIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14, ease: ARCHITECTURAL_EASE }}
          className="fixed inset-0 z-50 bg-obsidian/35 flex items-start justify-center pt-[12vh] px-4"
          onClick={() => setCommandOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-[540px] bg-light-surface rounded-xl border border-obsidian/20 shadow-arch-hover overflow-hidden"
          >
            <div className="px-4 h-12 border-b border-obsidian/10 flex items-center gap-2.5 bg-paper">
              <Search className="w-4 h-4 text-light-muted stroke-[1.5] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to PRs, specs, repositories, or pages..."
                className="flex-1 bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface placeholder:text-light-muted focus:ring-0"
              />
              <kbd className="font-mono text-mono-2xs px-1.5 py-0.5 rounded-sm bg-light-surface border border-obsidian/15 text-light-muted">
                ESC
              </kbd>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2 flex flex-col gap-0.5">
              {filtered.length === 0 ? (
                <div className="py-8 text-center font-mono text-mono-xs text-light-muted">
                  No matches for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((entry, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(entry)}
                      className={cn(
                        'w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-left transition-colors duration-state-change',
                        active
                          ? 'bg-paper border border-obsidian/10 text-light-on-surface'
                          : 'border border-transparent text-light-on-surface-variant hover:bg-paper/60'
                      )}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={cn(
                            'w-7 h-7 rounded-md flex items-center justify-center shrink-0 border',
                            active
                              ? 'bg-gold-wash border-brand-yellow/60 text-obsidian'
                              : 'bg-paper border-obsidian/10 text-light-muted'
                          )}
                        >
                          {entry.icon}
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="font-label text-label-sm text-light-on-surface truncate">
                            {entry.title}
                          </span>
                          <span className="font-mono text-mono-2xs text-light-muted truncate">
                            {entry.meta}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {entry.shortcut && (
                          <kbd className="font-mono text-[11px] leading-[14px] px-1.5 py-0.5 rounded-sm bg-light-surface border border-obsidian/15 text-light-muted">
                            {entry.shortcut}
                          </kbd>
                        )}
                        <ArrowRight
                          className={cn(
                            'w-3.5 h-3.5 stroke-[1.5] shrink-0 transition-opacity',
                            active ? 'opacity-100 text-obsidian' : 'opacity-0'
                          )}
                        />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2 border-t border-obsidian/10 bg-paper flex items-center justify-between font-mono text-mono-2xs text-light-muted">
              <span>↑↓ Navigate · ↵ Open</span>
              <span>GitRabbit Command</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
