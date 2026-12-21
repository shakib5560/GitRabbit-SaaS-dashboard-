'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { TRANSITION_PAGE } from '@/lib/motion';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';
import { CommandPaletteModal } from '@/components/ui/CommandPaletteModal';
import { ConnectRepoModal } from '@/components/ui/ConnectRepoModal';
import { WorkspaceSettingsDrawer } from '@/components/ui/WorkspaceSettingsDrawer';
import { ToastViewport } from '@/components/ui/ToastViewport';

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const mainScrollRef = useRef<HTMLDivElement>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Reset main scroll on route change (or scroll smoothly to hash target)
  useEffect(() => {
    const container = mainScrollRef.current;
    if (!container) return;

    const hash = window.location.hash;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    container.scrollTop = 0;
    setIsScrolled(false);
  }, [pathname]);

  // Two-key "Go to" navigation shortcuts (G+O, G+R, G+T, G+B)
  useEffect(() => {
    let waitingForSecondKey = false;
    let timerId: number | null = null;

    const reset = () => {
      waitingForSecondKey = false;
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        !target ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) ||
        target.isContentEditable
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      if (waitingForSecondKey) {
        if (key === 'o') {
          event.preventDefault();
          router.push('/');
        } else if (key === 'r') {
          event.preventDefault();
          router.push('/repositories');
        } else if (key === 't') {
          event.preventDefault();
          router.push('/team');
        } else if (key === 'b') {
          event.preventDefault();
          router.push('/billing');
        }
        reset();
        return;
      }

      if (key === 'g') {
        waitingForSecondKey = true;
        timerId = window.setTimeout(reset, 800);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      reset();
    };
  }, [router]);

  const handleMainScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const nextScrolled = e.currentTarget.scrollTop > 4;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }
  };

  return (
    <div className="h-[100dvh] w-full overflow-hidden flex bg-canvas">
      <Sidebar mobileOpen={mobileNavOpen} onCloseMobile={() => setMobileNavOpen(false)} />

      <div className="flex-1 min-w-0 h-full flex flex-col overflow-hidden bg-canvas">
        <TopHeader
          onOpenMobileNav={() => setMobileNavOpen(true)}
          isScrolled={isScrolled}
        />

        <div
          ref={mainScrollRef}
          onScroll={handleMainScroll}
          className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain scroll-smooth"
        >
          <main className="w-full max-w-[1280px] mx-auto p-4 sm:p-6 flex flex-col gap-5">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={TRANSITION_PAGE}
              className="flex flex-col gap-5"
            >
              {children}
            </motion.div>
          </main>
        </div>
      </div>

      <CommandPaletteModal />
      <ConnectRepoModal />
      <WorkspaceSettingsDrawer />
      <ToastViewport />
    </div>
  );
}
