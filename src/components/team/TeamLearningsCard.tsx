'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { EyebrowSquare } from '@/components/ui/BrandHairline';

export function TeamLearningsCard() {
  const { learnings, approveLearning, togglePinLearning, updateLearningDescription } =
    useWorkspace();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const startEdit = (id: string, current: string) => {
    setEditingId(id);
    setDraft(current);
  };

  const saveEdit = (id: string) => {
    if (draft.trim()) {
      updateLearningDescription(id, draft.trim());
    }
    setEditingId(null);
  };

  return (
    <ArchitecturalCard
      as="article"
      interactive
      className="lg:col-span-6 p-5 flex flex-col justify-between gap-4"
    >
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <EyebrowSquare />
          <h2 className="font-title text-title-md text-light-on-surface">
            Shared Team Learnings &amp; conventions
          </h2>
        </div>
        <span className="font-mono text-mono-2xs px-2 py-0.5 rounded-sm bg-paper border border-obsidian/10 text-light-muted tabular-nums whitespace-nowrap">
          24 active rules
        </span>
      </header>

      <div className="flex flex-col gap-3">
        {learnings.map((item) => {
          const isEditing = editingId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-lg bg-paper border border-obsidian/10 border-l-[3px] border-l-brand-yellow p-3.5 flex flex-col gap-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-mono-xs text-light-on-surface">
                    {item.key}
                  </span>
                  {item.pinned && (
                    <span className="font-mono text-mono-2xs px-1.5 py-0.5 rounded-sm bg-gold-wash border border-brand-yellow/50 text-light-on-surface">
                      Pinned
                    </span>
                  )}
                </div>
                <span className="font-mono text-mono-2xs text-light-muted">{item.source}</span>
              </div>

              {isEditing ? (
                <div className="flex flex-col gap-2">
                  <textarea
                    rows={2}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    className="w-full rounded bg-light-surface border border-obsidian/20 p-2 font-body text-body-sm text-light-on-surface focus:border-obsidian focus:ring-0"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => saveEdit(item.id)}
                      className="px-2.5 py-1 rounded bg-obsidian hover:bg-obsidian-hover text-light-on-primary dark:bg-[#EFECE6] dark:hover:bg-white dark:text-[#141413] font-label text-label-sm"
                    >
                      Save rule
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="px-2.5 py-1 rounded bg-light-surface hover:bg-paper-hover border border-obsidian/15 font-label text-label-sm text-light-muted"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.description}
                </p>
              )}

              {!isEditing && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {!item.approved ? (
                    <button
                      type="button"
                      onClick={() => approveLearning(item.id)}
                      className="px-2.5 py-1 rounded bg-pass-surface hover:bg-pass/15 text-pass-ink border border-pass/20 font-label text-label-sm transition-colors"
                    >
                      Approve
                    </button>
                  ) : item.id === 'lrn-1' ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-pass-surface text-pass-ink border border-pass/20 font-label text-label-sm">
                      <Check className="w-3 h-3 stroke-[1.5]" />
                      Approved
                    </span>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => startEdit(item.id, item.description)}
                    className="px-2.5 py-1 rounded bg-light-surface hover:bg-paper-hover text-light-on-surface border border-obsidian/15 font-label text-label-sm transition-colors"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => togglePinLearning(item.id)}
                    className={`px-2.5 py-1 rounded bg-light-surface hover:bg-paper-hover border border-obsidian/15 font-label text-label-sm transition-colors ${
                      item.pinned ? 'text-light-muted' : 'text-light-on-surface'
                    }`}
                  >
                    {item.pinned ? 'Unpin' : 'Pin org-wide'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </ArchitecturalCard>
  );
}
