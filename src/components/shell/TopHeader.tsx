'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, Coins, Menu, Moon, Plus, Search, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useWorkspace } from '@/context/WorkspaceContext';
import type { Timeframe } from '@/lib/mock-data';
import { ARCHITECTURAL_EASE } from '@/lib/motion';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { TactileButton } from '@/components/ui/TactileButton';
import { cn } from '@/lib/utils';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Workspace overview',
  '/billing': 'Rabbit Coins & Billing',
  '/team': 'Team & Roles',
  '/repositories': 'Repositories & Git',
};

const TIMEFRAME_OPTIONS: Array<{ value: Timeframe; label: string }> = [
  { value: '7d', label: '7d' },
  { value: '30d', label: '30d' },
  { value: '90d', label: '90d' },
];

export function TopHeader({
  onOpenMobileNav,
  isScrolled = false,
}: {
  onOpenMobileNav: () => void;
  isScrolled?: boolean;
}) {
  const pathname = usePathname();
  const { preference, resolvedTheme, toggleTheme, mounted } = useTheme();
  const {
    timeframe,
    setTimeframe,
    coins,
    setCommandOpen,
    setConnectModalOpen,
    notifications,
    unreadCount,
    markAllNotificationsRead,
  } = useWorkspace();

  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const pageTitle = PAGE_TITLES[pathname] ?? 'Workspace overview';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={cn(
        'h-header-height bg-light-surface dark:bg-[#161513] border-b border-obsidian/10 px-4 sm:px-5 flex items-center justify-between gap-2.5 shrink-0 relative z-20 transition-[background-color,box-shadow] duration-state-change ease-state-change',
        isScrolled &&
          'shadow-[0_1px_0_rgba(20,20,19,0.06),0_8px_20px_-12px_rgba(20,20,19,0.12)] dark:shadow-[0_1px_0_rgba(239,236,230,0.06),0_10px_24px_-12px_rgba(0,0,0,0.7)]'
      )}
    >
      {/* Left: Mobile Menu + Heading & Zero-Retention Live Chip */}
      <div className="flex items-center gap-2 min-w-0 shrink-0">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded bg-paper border border-obsidian/10 text-light-on-surface hover:bg-paper-hover transition-colors"
        >
          <Menu className="w-4 h-4 stroke-[1.5]" />
        </button>

        <div className="overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.h1
              key={pageTitle}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
              className="font-headline text-headline-md text-light-on-surface whitespace-nowrap"
            >
              {pageTitle}
            </motion.h1>
          </AnimatePresence>
        </div>

        <span className="hidden 2xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-paper border border-obsidian/10 whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-pass shrink-0" />
          <span className="font-mono text-mono-2xs text-light-on-surface-variant tabular-nums">
            0B code retained · 40+ analyzers active
          </span>
        </span>
        <span className="hidden xl:inline-flex 2xl:hidden items-center gap-1.5 px-2 py-1 rounded-md bg-paper border border-obsidian/10 whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-pass shrink-0" />
          <span className="font-mono text-mono-2xs text-light-on-surface-variant tabular-nums">
            0B retained · 40+
          </span>
        </span>
      </div>

      {/* Center: Command Search Bar */}
      <button
        type="button"
        onClick={() => setCommandOpen(true)}
        aria-label="Open command search"
        className="hidden md:flex flex-1 min-w-[160px] max-w-[220px] 2xl:max-w-[340px] h-9 bg-paper hover:bg-paper-hover rounded border border-obsidian/15 hover:border-obsidian/30 px-2.5 items-center justify-between gap-2 transition-colors duration-state-change text-left"
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <Search className="w-3.5 h-3.5 text-light-muted stroke-[1.5] shrink-0" />
          <span className="font-body text-body-sm text-light-muted truncate">
            Search PRs, specs, or @gitrabbit...
          </span>
        </div>
        <kbd className="font-mono text-mono-2xs px-1.5 py-0.5 rounded-sm bg-light-surface border border-obsidian/15 text-light-muted shrink-0">
          ⌘K
        </kbd>
      </button>

      {/* Right Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <SlidingTabs
          options={TIMEFRAME_OPTIONS}
          value={timeframe}
          onChange={setTimeframe}
          layoutId="header-timeframe-pill"
          ariaLabel="Timeframe"
          size="xs"
          mono
          className="hidden sm:inline-flex"
        />

        <Link
          href="/billing"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-gold-wash border border-brand-yellow/60 hover:bg-brand-yellow/25 transition-colors duration-state-change whitespace-nowrap"
        >
          <Coins className="w-3.5 h-3.5 text-warning-ink stroke-[1.5]" />
          <AnimatedNumber
            value={coins}
            decimals={1}
            suffix=" Coins"
            className="font-mono text-mono-xs text-light-on-surface tabular-nums"
          />
          <span className="w-4 h-4 rounded-sm bg-light-surface border border-obsidian/15 flex items-center justify-center font-mono text-mono-2xs text-light-on-surface">
            +
          </span>
        </Link>

        {/* Theme Mode Switcher (Light / Dark with Expanding Circular Reveal) */}
        <TactileButton
          variant="icon"
          data-theme-toggle="true"
          aria-label={
            mounted && resolvedTheme === 'dark'
              ? 'Switch to light mode'
              : 'Switch to dark mode'
          }
          title={
            mounted
              ? `Theme: ${resolvedTheme === 'dark' ? 'Dark' : 'Light'}${
                  preference === 'system' ? ' (Auto)' : ''
                }`
              : 'Toggle theme'
          }
          onClick={(e) => toggleTheme(e.currentTarget)}
          className="relative overflow-hidden"
        >
          {mounted && resolvedTheme === 'dark' ? (
            <Sun className="w-4 h-4 stroke-[1.5] text-brand-yellow" />
          ) : (
            <Moon className="w-4 h-4 stroke-[1.5]" />
          )}
        </TactileButton>

        {/* Notification Bell + Popover */}
        <div className="relative" ref={notifRef}>
          <TactileButton
            variant="icon"
            aria-label="Notifications"
            onClick={() => setNotifOpen((prev) => !prev)}
            className="relative"
          >
            <Bell className="w-4 h-4 stroke-[1.5]" />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-brand-yellow border border-obsidian-solid" />
            )}
          </TactileButton>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
                className="absolute right-0 mt-2 w-[320px] bg-light-surface rounded-xl border border-obsidian/15 shadow-arch-hover overflow-hidden z-40"
              >
                <div className="px-3.5 py-2.5 border-b border-obsidian/10 bg-paper flex items-center justify-between">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Notifications ({unreadCount} unread)
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="font-mono text-mono-2xs text-light-muted hover:text-light-on-surface transition-colors"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <ul className="divide-y divide-obsidian/10">
                  {notifications.map((n) => (
                    <li
                      key={n.id}
                      className={cn(
                        'px-3.5 py-2.5 flex items-start gap-2.5 transition-colors hover:bg-paper/70',
                        n.unread && 'bg-gold-wash/25'
                      )}
                    >
                      <span
                        className={cn(
                          'w-1.5 h-1.5 rounded-full mt-1.5 shrink-0',
                          n.tone === 'critical' && 'bg-critical',
                          n.tone === 'warning' && 'bg-brand-yellow',
                          n.tone === 'pass' && 'bg-pass',
                          n.tone === 'info' && 'bg-obsidian'
                        )}
                      />
                      <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                        <span className="font-label text-label-sm text-light-on-surface">
                          {n.title}
                        </span>
                        <span className="font-mono text-mono-2xs text-light-muted truncate">
                          {n.meta}
                        </span>
                      </div>
                      <span className="font-mono text-mono-2xs text-light-muted shrink-0 tabular-nums">
                        {n.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Primary Tactile CTA */}
        <TactileButton
          variant="primary"
          size="md"
          onClick={() => setConnectModalOpen(true)}
          className="px-2.5 py-2 text-label-sm"
        >
          <Plus aria-hidden="true" className="w-3.5 h-3.5 stroke-[1.5]" />
          <span className="hidden sm:inline">Connect repo</span>
        </TactileButton>
      </div>
    </header>
  );
}
