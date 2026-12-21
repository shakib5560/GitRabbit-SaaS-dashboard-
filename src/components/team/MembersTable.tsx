'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, GitBranch, GitCommitHorizontal, Github, Gitlab, MoreHorizontal } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import type { MemberRole } from '@/lib/mock-data';
import { ARCHITECTURAL_EASE } from '@/lib/motion';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { EyebrowSquare } from '@/components/ui/BrandHairline';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { cn } from '@/lib/utils';

type RoleFilter = 'all' | MemberRole;

function ProviderMiniIcon({ code }: { code: 'GH' | 'GL' | 'BB' | 'SSH' }) {
  if (code === 'GH') return <Github className="w-3 h-3 stroke-[1.5]" />;
  if (code === 'GL') return <Gitlab className="w-3 h-3 stroke-[1.5]" />;
  if (code === 'BB') return <GitCommitHorizontal className="w-3 h-3 stroke-[1.5]" />;
  return <GitBranch className="w-3 h-3 stroke-[1.5]" />;
}

export function MembersTable() {
  const { members, updateMemberRole, pushToast } = useWorkspace();
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const openMenuRef = useRef<HTMLTableCellElement>(null);

  useEffect(() => {
    if (!openMenuId) return;
    const handleMouseDown = (e: MouseEvent) => {
      if (openMenuRef.current && !openMenuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenuId]);

  const totalMembers = 12 + Math.max(0, members.length - 5);

  const tabs: Array<{ value: RoleFilter; label: string }> = [
    { value: 'all', label: `All (${totalMembers})` },
    { value: 'Admin', label: 'Admins' },
    { value: 'Maintainer', label: 'Maintainers' },
    { value: 'Reviewer', label: 'Reviewers' },
  ];

  const filtered = useMemo(() => {
    if (roleFilter === 'all') return members;
    return members.filter((m) => m.role === roleFilter);
  }, [members, roleFilter]);

  return (
    <ArchitecturalCard
      as="section"
      aria-label="Members and role-based access"
      className="overflow-visible flex flex-col"
    >
      <div className="px-5 py-3.5 border-b border-obsidian/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <EyebrowSquare />
          <h2 className="font-title text-title-md text-light-on-surface">
            Members &amp; role-based access
          </h2>
        </div>

        <SlidingTabs
          options={tabs}
          value={roleFilter}
          onChange={setRoleFilter}
          layoutId="team-role-filter-tab"
          ariaLabel="Role filter"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-paper border-b border-obsidian/10">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-mono text-mono-2xs text-light-muted">
                Member
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted">
                Git handle &amp; providers
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted">
                Role
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted text-right"
              >
                PR / Peer reviews
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-mono text-mono-2xs text-light-muted text-right"
              >
                Last active
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 font-mono text-mono-2xs text-light-muted text-right"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-obsidian/10">
            {filtered.map((member) => {
              const menuOpen = openMenuId === member.id;
              return (
                <motion.tr
                  key={member.id}
                  layout="position"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: ARCHITECTURAL_EASE }}
                  className="hover:bg-paper transition-colors duration-state-change"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center font-mono text-mono-2xs shrink-0',
                          member.avatarVariant === 'obsidian' &&
                            'bg-obsidian dark:bg-[#2A2925] dark:border dark:border-white/15 text-light-on-primary',
                          member.avatarVariant === 'gold' &&
                            'bg-gold-wash text-light-on-surface border border-brand-yellow/50',
                          member.avatarVariant === 'paper' &&
                            'bg-paper text-light-on-surface border border-obsidian/15',
                          member.avatarVariant === 'paper-hover' &&
                            'bg-paper-hover text-light-on-surface border border-obsidian/15',
                          member.avatarVariant === 'muted' &&
                            'bg-paper text-light-muted border border-obsidian/15'
                        )}
                      >
                        {member.initials}
                      </span>
                      <div className="flex flex-col">
                        <span className="font-label text-label-md text-light-on-surface">
                          {member.name}
                        </span>
                        <span className="font-mono text-mono-2xs text-light-muted">
                          {member.email}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-mono-2xs">
                      <span className="text-light-on-surface">{member.handle}</span>
                      {member.providers.map((p) => (
                        <span
                          key={p}
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm bg-paper border border-obsidian/10 text-light-on-surface-variant"
                        >
                          <ProviderMiniIcon code={p} />
                          {p}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 px-2 py-0.5 rounded-sm font-mono text-mono-2xs',
                        member.role === 'Admin' &&
                          'bg-gold-wash border border-brand-yellow/50 text-light-on-surface',
                        member.role === 'Maintainer' &&
                          'bg-obsidian dark:bg-[#2A2925] dark:border dark:border-white/15 text-on-obsidian',
                        member.role === 'Reviewer' &&
                          'bg-paper border border-obsidian/15 text-light-on-surface'
                      )}
                    >
                      {member.role}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right font-mono text-mono-xs text-light-on-surface tabular-nums whitespace-nowrap">
                    {member.reviewsLabel}
                  </td>
                  <td className="px-3 py-3 text-right font-mono text-mono-2xs text-light-muted tabular-nums whitespace-nowrap">
                    {member.lastActive}
                  </td>
                  <td
                    ref={menuOpen ? openMenuRef : undefined}
                    className="px-4 py-3 text-right relative"
                  >
                    <button
                      type="button"
                      aria-label={`Manage ${member.name}`}
                      onClick={() => setOpenMenuId(menuOpen ? null : member.id)}
                      className="p-1.5 rounded hover:bg-paper-hover text-light-muted hover:text-light-on-surface transition-colors"
                    >
                      <MoreHorizontal className="w-4 h-4 stroke-[1.5]" />
                    </button>

                    <AnimatePresence>
                      {menuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -4, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -4, scale: 0.98 }}
                          transition={{ duration: 0.14, ease: ARCHITECTURAL_EASE }}
                          className="absolute right-4 top-11 z-30 w-44 bg-light-surface rounded-lg border border-obsidian/15 shadow-arch-hover p-1 text-left"
                        >
                          <div className="px-2 py-1 font-mono text-mono-2xs text-light-muted border-b border-obsidian/10 mb-1">
                            Assign role
                          </div>
                          {(['Admin', 'Maintainer', 'Reviewer'] as MemberRole[]).map((roleOpt) => (
                            <button
                              key={roleOpt}
                              type="button"
                              onClick={() => {
                                updateMemberRole(member.id, roleOpt);
                                setOpenMenuId(null);
                              }}
                              className={cn(
                                'w-full px-2 py-1.5 rounded text-left font-label text-label-sm transition-colors',
                                member.role === roleOpt
                                  ? 'bg-gold-wash text-light-on-surface'
                                  : 'hover:bg-paper-hover text-light-on-surface-variant'
                              )}
                            >
                              {roleOpt}
                            </button>
                          ))}
                          <div className="border-t border-obsidian/10 mt-1 pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard?.writeText(member.handle).catch(() => {});
                                pushToast(`Copied ${member.handle}`);
                                setOpenMenuId(null);
                              }}
                              className="w-full px-2 py-1.5 rounded hover:bg-paper-hover flex items-center gap-1.5 font-mono text-mono-2xs text-light-on-surface"
                            >
                              <Copy className="w-3 h-3 stroke-[1.5]" />
                              <span>Copy handle</span>
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </ArchitecturalCard>
  );
}
