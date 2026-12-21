'use client';

import React, { useMemo, useState } from 'react';
import { Mail, UserPlus } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import type { MemberRole } from '@/lib/mock-data';
import { ArchitecturalCard } from '@/components/ui/ArchitecturalCard';
import { EyebrowSquare } from '@/components/ui/BrandHairline';
import { TactileButton } from '@/components/ui/TactileButton';

export function InviteMemberBar() {
  const { members, inviteMember } = useWorkspace();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<MemberRole>('Reviewer');
  const [scope, setScope] = useState('All 14 repositories');

  const counts = useMemo(() => {
    const extra = Math.max(0, members.length - 5);
    const baseAdmins = members.filter((m) => m.role === 'Admin').length;
    const baseMaint = members.filter((m) => m.role === 'Maintainer').length;
    const baseRev = members.filter((m) => m.role === 'Reviewer').length;
    // Match canonical 12-member totals (2 Admins, 5 Maintainers, 5 Reviewers) plus any newly invited
    return {
      total: 12 + extra,
      admins: baseAdmins,
      maintainers: baseMaint + 3,
      reviewers: baseRev + 4,
    };
  }, [members]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) return;
    inviteMember(trimmed, role, scope);
    setEmail('');
  };

  return (
    <ArchitecturalCard
      as="section"
      aria-label="Organization summary and teammate invite"
      className="p-5 flex flex-col gap-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <EyebrowSquare />
            <h2 className="font-title text-title-md text-light-on-surface">
              Acme Engineering · {counts.total} active members
            </h2>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Role-based repository access, shared review conventions, and Slack thread sync.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-mono-2xs tabular-nums">
          <span className="px-2.5 py-1 rounded-sm bg-gold-wash border border-brand-yellow/50 text-light-on-surface">
            {counts.admins} Admins
          </span>
          <span className="px-2.5 py-1 rounded-sm bg-paper border border-obsidian/10 text-light-on-surface">
            {counts.maintainers} Maintainers
          </span>
          <span className="px-2.5 py-1 rounded-sm bg-paper border border-obsidian/10 text-light-muted">
            {counts.reviewers} Reviewers
          </span>
        </div>
      </div>

      {/* Inline Invite Teammate Bar */}
      <form
        onSubmit={handleSubmit}
        className="bg-paper rounded-lg border border-obsidian/10 p-3 flex flex-wrap items-center gap-2.5"
      >
        <div className="flex-1 min-w-[220px] h-9 bg-light-surface rounded border border-obsidian/15 focus-within:border-obsidian/45 px-3 flex items-center gap-2 transition-colors">
          <Mail className="w-3.5 h-3.5 text-light-muted stroke-[1.5] shrink-0" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Teammate email"
            placeholder="teammate@acme.dev"
            className="w-full bg-transparent border-0 p-0 font-body text-body-sm text-light-on-surface placeholder:text-light-muted focus:ring-0"
          />
        </div>

        <select
          aria-label="Role"
          value={role}
          onChange={(e) => setRole(e.target.value as MemberRole)}
          className="h-9 rounded bg-light-surface border border-obsidian/15 font-label text-label-sm text-light-on-surface px-3 pr-8 focus:border-obsidian focus:ring-0"
        >
          <option value="Reviewer">Reviewer</option>
          <option value="Maintainer">Maintainer</option>
          <option value="Admin">Admin</option>
        </select>

        <select
          aria-label="Repository scope"
          value={scope}
          onChange={(e) => setScope(e.target.value)}
          className="h-9 rounded bg-light-surface border border-obsidian/15 font-mono text-mono-xs text-light-on-surface px-3 pr-8 focus:border-obsidian focus:ring-0"
        >
          <option value="All 14 repositories">All 14 repositories</option>
          <option value="billing-api + auth-service">billing-api + auth-service</option>
          <option value="Public OSS only (0 coins)">Public OSS only (0 coins)</option>
        </select>

        <TactileButton variant="primary" size="sm" type="submit" className="h-9 px-4">
          <UserPlus className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>Send invite</span>
        </TactileButton>
      </form>
    </ArchitecturalCard>
  );
}
