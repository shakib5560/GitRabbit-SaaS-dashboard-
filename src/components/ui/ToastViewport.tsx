'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { ARCHITECTURAL_EASE } from '@/lib/motion';

export function ToastViewport() {
  const { toasts, dismissToast } = useWorkspace();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
            className="pointer-events-auto bg-obsidian dark:bg-[#24231F] text-on-obsidian border border-white/10 dark:border-white/15 rounded-lg px-3.5 py-2.5 shadow-arch-hover flex items-start justify-between gap-3"
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <span className="w-1.5 h-1.5 mt-1.5 rounded-none bg-brand-yellow shrink-0" />
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-label text-label-sm text-on-obsidian">
                  {toast.title}
                </span>
                {toast.detail && (
                  <span className="font-mono text-mono-2xs text-on-obsidian-muted truncate">
                    {toast.detail}
                  </span>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="p-0.5 rounded text-on-obsidian-muted hover:text-on-obsidian transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5 stroke-[1.5]" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
