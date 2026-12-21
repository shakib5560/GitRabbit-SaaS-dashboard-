'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Check,
  ChevronsUpDown,
  Coins,
  FileCheck2,
  FolderGit2,
  GitBranch,
  GitPullRequest,
  Github,
  Gitlab,
  LayoutDashboard,
  Settings,
  SlidersHorizontal,
  Terminal,
  Users,
  X,
} from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { ARCHITECTURAL_EASE, TRANSITION_SURFACE } from '@/lib/motion';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { cn } from '@/lib/utils';

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  matchPaths: string[];
  badge?: string;
  badgeTone?: 'neutral' | 'gold';
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    href: '/',
    icon: LayoutDashboard,
    matchPaths: ['/'],
  },
  {
    id: 'pull-requests',
    label: 'Pull Requests',
    href: '/#pr-workbench',
    icon: GitPullRequest,
    matchPaths: [],
    badge: '14',
    badgeTone: 'neutral',
  },
  {
    id: 'spec-verification',
    label: 'Spec Verification',
    href: '/?filter=drift#pr-workbench',
    icon: FileCheck2,
    matchPaths: [],
    badge: 'v2',
    badgeTone: 'gold',
  },
  {
    id: 'repositories',
    label: 'Repositories & Git',
    href: '/repositories',
    icon: FolderGit2,
    matchPaths: ['/repositories'],
  },
  {
    id: 'ai-rules',
    label: 'AI Rules (.gitrabbit.yaml)',
    href: '/repositories#yaml-workbench',
    icon: SlidersHorizontal,
    matchPaths: [],
  },
  {
    id: 'analytics',
    label: 'Review Analytics',
    href: '/#telemetry',
    icon: BarChart3,
    matchPaths: [],
  },
  {
    id: 'team',
    label: 'Team & Roles',
    href: '/team',
    icon: Users,
    matchPaths: ['/team'],
  },
  {
    id: 'billing',
    label: 'Rabbit Coins & Billing',
    href: '/billing',
    icon: Coins,
    matchPaths: ['/billing'],
  },
  {
    id: 'integrations',
    label: 'CLI, IDE & Slack',
    href: '/team#slack-sync',
    icon: Terminal,
    matchPaths: [],
  },
];

const QUICK_REPOS = [
  { name: 'billing-api', provider: 'github' as const, status: 'pass' as const, title: 'Indexed' },
  { name: 'core-web', provider: 'github' as const, status: 'pass' as const, title: 'Indexed' },
  { name: 'auth-service', provider: 'gitlab' as const, status: 'pass' as const, title: 'Indexed' },
  {
    name: 'infra-git',
    provider: 'generic' as const,
    status: 'sync' as const,
    title: 'Re-indexing AST',
  },
];

export function Sidebar({
  mobileOpen,
  onCloseMobile,
}: {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    workspace,
    workspaces,
    setWorkspaceById,
    coins,
    weeklyBurn,
    setSelectedYamlRepo,
    setSettingsOpen,
  } = useWorkspace();
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);

  const walletPct = Math.min(100, Math.max(12, Math.round((coins / 117) * 100)));

  // Close workspace switcher on outside click or Escape
  useEffect(() => {
    if (!switcherOpen) return;
    const handleMouseDown = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSwitcherOpen(false);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [switcherOpen]);

  const handleNavScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrolled = e.currentTarget.scrollTop > 4;
    if (scrolled !== navScrolled) {
      setNavScrolled(scrolled);
    }
  };

  const sidebarContent = (
    <div className="w-sidebar-width shrink-0 h-full bg-paper border-r border-obsidian/10 flex flex-col overflow-hidden">
      {/* Zone 1: Pinned Brand & Workspace Switcher */}
      <div
        className={cn(
          'shrink-0 p-3.5 pb-3 flex flex-col gap-3 border-b transition-colors duration-state-change',
          navScrolled ? 'border-obsidian/10' : 'border-transparent'
        )}
      >
        <div className="flex items-center justify-between px-1">
          <Link href="/" className="flex items-center gap-2.5 group" onClick={onCloseMobile}>
            <img
              src="/rabbit-favicon.png"
              alt="GitRabbit pixel mascot"
              className="w-7 h-7 pixelated object-contain transition-transform duration-state-change ease-state-change group-hover:-translate-y-[1px]"
            />
            <span className="font-headline text-headline-md text-light-on-surface">
              GitRabbit
            </span>
          </Link>
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-mono-2xs px-1.5 py-0.5 rounded-sm bg-paper-hover border border-obsidian/10 text-light-muted">
              v2.4
            </span>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation"
              className="lg:hidden p-1 rounded text-light-muted hover:text-light-on-surface hover:bg-paper-hover"
            >
              <X className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>
        </div>

        <div className="relative" ref={switcherRef}>
          <button
            type="button"
            aria-expanded={switcherOpen}
            onClick={() => setSwitcherOpen((prev) => !prev)}
            className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded bg-light-surface hover:bg-paper-hover border border-obsidian/10 hover:border-obsidian/25 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-obsidian"
          >
            <div className="flex flex-col items-start text-left min-w-0">
              <span className="font-label text-label-sm text-light-on-surface whitespace-nowrap">
                {workspace.name}
              </span>
              <span className="font-mono text-[10.5px] leading-[14px] tracking-[-0.01em] text-light-muted tabular-nums whitespace-nowrap">
                {workspace.seats} seats · {workspace.plan}
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <span className="font-mono text-[10.5px] leading-[14px] px-1.5 py-0.5 rounded-sm bg-gold-wash border border-brand-yellow/50 text-light-on-surface">
                {workspace.role}
              </span>
              <ChevronsUpDown className="w-3.5 h-3.5 text-light-muted stroke-[1.5]" />
            </div>
          </button>

          <AnimatePresence>
            {switcherOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.15, ease: ARCHITECTURAL_EASE }}
                className="absolute left-0 right-0 mt-1.5 z-30 bg-light-surface rounded-lg border border-obsidian/15 shadow-arch-hover p-1 flex flex-col gap-0.5"
              >
                {workspaces.map((ws) => {
                  const selected = ws.id === workspace.id;
                  return (
                    <button
                      key={ws.id}
                      type="button"
                      onClick={() => {
                        setWorkspaceById(ws.id);
                        setSwitcherOpen(false);
                      }}
                      className={cn(
                        'w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-md text-left transition-colors duration-state-change',
                        selected
                          ? 'bg-paper text-light-on-surface'
                          : 'hover:bg-paper-hover text-light-on-surface-variant'
                      )}
                    >
                      <div className="flex flex-col min-w-0">
                        <span className="font-label text-label-sm truncate">{ws.name}</span>
                        <span className="font-mono text-mono-2xs text-light-muted tabular-nums">
                          {ws.seats} seats · {ws.plan}
                        </span>
                      </div>
                      {selected && (
                        <Check className="w-3.5 h-3.5 text-obsidian stroke-[1.5] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Zone 2: Independently Scrollable Navigation & Quick Repos */}
      <div
        onScroll={handleNavScroll}
        data-testid="sidebar-nav-scroll"
        className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain sidebar-scroll px-3.5 py-2 flex flex-col gap-4"
      >
        {/* Primary Navigation */}
        <nav aria-label="Workspace navigation" className="flex flex-col gap-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.matchPaths.includes(pathname);
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={onCloseMobile}
                className={cn(
                  'relative flex items-center justify-between px-2 py-2 rounded transition-colors duration-state-change ease-state-change group',
                  isActive
                    ? 'text-light-on-surface'
                    : 'text-light-on-surface-variant hover:bg-paper-hover hover:text-light-on-surface'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active-bg"
                    transition={TRANSITION_SURFACE}
                    className="absolute inset-0 rounded bg-light-surface border border-obsidian/10 shadow-sm"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2 min-w-0">
                  <span className="w-1.5 h-1.5 shrink-0 flex items-center justify-center">
                    {isActive && (
                      <motion.span
                        layoutId="sidebar-active-marker"
                        transition={TRANSITION_SURFACE}
                        className="w-1.5 h-1.5 rounded-none bg-brand-yellow border border-obsidian/40"
                      />
                    )}
                  </span>
                  <Icon
                    className={cn(
                      'w-4 h-4 stroke-[1.5] shrink-0 transition-transform duration-state-change',
                      isActive ? 'text-light-on-surface' : 'group-hover:translate-x-[0.5px]'
                    )}
                  />
                  <span
                    className={cn(
                      'font-label whitespace-nowrap',
                      item.id === 'ai-rules' ? 'text-[12px] leading-[18px]' : 'text-label-md',
                      isActive && 'font-semibold'
                    )}
                  >
                    {item.label}
                  </span>
                </span>
                {item.badge && (
                  <span
                    className={cn(
                      'relative z-10 font-mono text-mono-2xs px-1.5 py-0.5 rounded-sm border shrink-0 tabular-nums',
                      item.badgeTone === 'gold'
                        ? 'bg-gold-wash border-brand-yellow/50 text-light-on-surface'
                        : 'bg-paper-hover border-obsidian/10 text-light-on-surface'
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Indexed Repositories Quick List */}
        <div className="border-t border-obsidian/10 pt-3.5 flex flex-col gap-2 pb-2">
          <div className="flex items-center justify-between px-1 gap-1">
            <span className="font-mono text-[11px] leading-[14px] text-light-muted whitespace-nowrap">
              Indexed repositories
            </span>
            <span className="font-mono text-[11px] leading-[14px] text-light-muted tabular-nums whitespace-nowrap">
              14 total
            </span>
          </div>
          <ul className="flex flex-col gap-1">
            {QUICK_REPOS.map((repo) => (
              <li key={repo.name}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedYamlRepo(repo.name);
                    onCloseMobile();
                    router.push('/repositories#yaml-workbench');
                  }}
                  className="w-full flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-paper-hover transition-colors duration-state-change"
                >
                  <span className="flex items-center gap-2">
                    {repo.provider === 'github' && (
                      <Github className="w-3.5 h-3.5 text-light-on-surface-variant stroke-[1.5]" />
                    )}
                    {repo.provider === 'gitlab' && (
                      <Gitlab className="w-3.5 h-3.5 text-light-on-surface-variant stroke-[1.5]" />
                    )}
                    {repo.provider === 'generic' && (
                      <GitBranch className="w-3.5 h-3.5 text-light-on-surface-variant stroke-[1.5]" />
                    )}
                    <span className="font-mono text-mono-xs text-light-on-surface">
                      {repo.name}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'w-1.5 h-1.5 rounded-full',
                      repo.status === 'pass' ? 'bg-pass' : 'bg-brand-yellow'
                    )}
                    title={repo.title}
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Zone 3: Pinned Bottom Rabbit Coin Wallet + User Footer */}
      <div className="shrink-0 p-3.5 flex flex-col gap-3 border-t border-obsidian/10 bg-paper">
        <div className="bg-obsidian dark:bg-[#0D0D0C] rounded-lg border border-white/10 dark:border-brand-yellow/25 p-3.5 text-on-obsidian flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-brand-yellow/15 border border-brand-yellow/40 flex items-center justify-center">
                <Coins className="w-3 h-3 text-brand-yellow stroke-[1.5]" />
              </span>
              <span className="font-label text-label-sm text-on-obsidian">Rabbit Coins</span>
            </div>
            <AnimatedNumber
              value={coins}
              decimals={1}
              className="font-mono text-mono-md text-brand-yellow tabular-nums"
            />
          </div>

          <p className="font-mono text-[11px] leading-[14px] text-on-obsidian-muted tabular-nums whitespace-nowrap">
            Never expire · ~{weeklyBurn.toFixed(1)} coins/wk
          </p>

          <div className="w-full h-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-1 bg-brand-yellow rounded-full"
              initial={false}
              animate={{ width: `${walletPct}%` }}
              transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
            />
          </div>

          <Link
            href="/billing"
            onClick={onCloseMobile}
            className="w-full py-1.5 px-3 rounded btn-tactile-yellow flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-yellow"
          >
            <span className="font-label text-label-sm font-semibold">Top up coins →</span>
          </Link>
        </div>

        <div className="flex items-center justify-between px-1 pt-1">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-full bg-obsidian dark:bg-[#2A2925] dark:border dark:border-white/10 text-light-on-primary flex items-center justify-center font-mono text-mono-2xs shrink-0">
              AM
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-sm text-light-on-surface truncate">
                Alex Morgan
              </span>
              <span className="font-mono text-mono-2xs text-light-muted truncate">
                alex@acme.dev
              </span>
            </div>
          </div>
          <button
            type="button"
            aria-label="Workspace settings"
            onClick={() => {
              onCloseMobile();
              setSettingsOpen(true);
            }}
            className="p-1.5 rounded text-light-muted hover:text-light-on-surface hover:bg-paper-hover transition-colors duration-state-change"
          >
            <Settings className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed-height independent sidebar */}
      <aside className="hidden lg:flex h-full w-sidebar-width shrink-0 flex-col bg-paper border-r border-obsidian/10 overflow-hidden z-30">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
            className="fixed inset-0 z-40 lg:hidden bg-obsidian/40 flex"
            onClick={onCloseMobile}
          >
            <motion.div
              initial={{ x: -248 }}
              animate={{ x: 0 }}
              exit={{ x: -248 }}
              transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="h-full"
            >
              {sidebarContent}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
