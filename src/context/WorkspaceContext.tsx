'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  INITIAL_LEARNINGS,
  INITIAL_LEDGER,
  INITIAL_MEMBERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PR_REVIEWS,
  INITIAL_REPOS,
  WORKSPACES,
  type GitProvider,
  type LedgerEntry,
  type MemberRole,
  type NotificationItem,
  type PullRequestReview,
  type RepositoryRecord,
  type TeamLearning,
  type TeamMember,
  type Timeframe,
  type WorkspaceOption,
} from '@/lib/mock-data';
import { formatCoins } from '@/lib/utils';

export type ReviewProfile = 'balanced' | 'assertive' | 'strict';

export interface ToastItem {
  id: string;
  title: string;
  detail?: string;
}

interface WorkspaceContextValue {
  workspace: WorkspaceOption;
  workspaces: WorkspaceOption[];
  setWorkspaceById: (id: string) => void;
  timeframe: Timeframe;
  setTimeframe: (tf: Timeframe) => void;
  coins: number;
  weeklyBurn: number;
  autoReload: boolean;
  setAutoReload: (enabled: boolean) => void;
  topUpCoins: (amount: number, packName: string, priceLabel: string) => void;
  ledger: LedgerEntry[];
  prReviews: PullRequestReview[];
  appliedPatches: Record<string, boolean>;
  applyPatch: (prId: string, ref: string, summary: string) => void;
  members: TeamMember[];
  inviteMember: (email: string, role: MemberRole, scope: string) => void;
  updateMemberRole: (memberId: string, role: MemberRole) => void;
  learnings: TeamLearning[];
  approveLearning: (id: string) => void;
  togglePinLearning: (id: string) => void;
  updateLearningDescription: (id: string, description: string) => void;
  repos: RepositoryRecord[];
  toggleRepoFlag: (id: string, flag: 'autoPr' | 'hiddenScans' | 'specCheck') => void;
  addRepository: (input: { name: string; provider: GitProvider; isOss?: boolean }) => void;
  selectedYamlRepo: string;
  setSelectedYamlRepo: (shortName: string) => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  connectModalOpen: boolean;
  setConnectModalOpen: (open: boolean) => void;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  reviewProfile: ReviewProfile;
  setReviewProfile: (profile: ReviewProfile) => void;
  notifications: NotificationItem[];
  unreadCount: number;
  markAllNotificationsRead: () => void;
  toasts: ToastItem[];
  pushToast: (title: string, detail?: string) => void;
  dismissToast: (id: string) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [workspace, setWorkspace] = useState<WorkspaceOption>(WORKSPACES[0]);
  const [timeframe, setTimeframe] = useState<Timeframe>('7d');
  const [coins, setCoins] = useState<number>(84.5);
  const [autoReload, setAutoReloadState] = useState<boolean>(true);
  const [ledger, setLedger] = useState<LedgerEntry[]>(INITIAL_LEDGER);
  const [appliedPatches, setAppliedPatches] = useState<Record<string, boolean>>({});
  const [members, setMembers] = useState<TeamMember[]>(INITIAL_MEMBERS);
  const [learnings, setLearnings] = useState<TeamLearning[]>(INITIAL_LEARNINGS);
  const [repos, setRepos] = useState<RepositoryRecord[]>(INITIAL_REPOS);
  const [selectedYamlRepo, setSelectedYamlRepo] = useState<string>('billing-api');
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [connectModalOpen, setConnectModalOpen] = useState<boolean>(false);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [reviewProfile, setReviewProfileState] = useState<ReviewProfile>('assertive');
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const weeklyBurn = 12.4;

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((title: string, detail?: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, title, detail }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  // Global ⌘K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (event.key === 'Escape') {
        setCommandOpen(false);
        setConnectModalOpen(false);
        setSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const setWorkspaceById = useCallback(
    (id: string) => {
      const next = WORKSPACES.find((w) => w.id === id);
      if (next) {
        setWorkspace(next);
        pushToast(`Switched workspace`, `${next.name} · ${next.plan}`);
      }
    },
    [pushToast]
  );

  const setAutoReload = useCallback(
    (enabled: boolean) => {
      setAutoReloadState(enabled);
      pushToast(
        enabled ? 'Auto-reload enabled' : 'Auto-reload paused',
        enabled
          ? 'Auto top-up below 15 coins (+30 Standard)'
          : 'Manual top-up only'
      );
    },
    [pushToast]
  );

  const topUpCoins = useCallback(
    (amount: number, packName: string, priceLabel: string) => {
      setCoins((prev) => {
        const nextBalance = Number((prev + amount).toFixed(1));
        const now = new Date();
        const ts = now.toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        });
        const newEntry: LedgerEntry = {
          id: `led-topup-${Date.now()}`,
          timestamp: ts,
          eventId: `PACK-${amount}`,
          repository: `${packName} Pack (${priceLabel})`,
          reviewType: 'Top-up',
          kind: 'topup',
          badgeStyle: 'topup',
          coinsDelta: amount,
          balanceAfter: nextBalance,
          invoiceId: `INV-2026-${Math.floor(13 + Math.random() * 80)}`,
        };
        setLedger((curr) => [newEntry, ...curr]);
        return nextBalance;
      });
      pushToast(
        `Added +${formatCoins(amount)} Rabbit Coins`,
        `${packName} Pack (${priceLabel}) · Never expire`
      );
    },
    [pushToast]
  );

  const applyPatch = useCallback(
    (prId: string, ref: string, summary: string) => {
      setAppliedPatches((prev) => ({ ...prev, [prId]: true }));
      pushToast(`Patch applied to ${ref}`, summary);
    },
    [pushToast]
  );

  const inviteMember = useCallback(
    (email: string, role: MemberRole, scope: string) => {
      const localPart = email.split('@')[0] || 'member';
      const displayName = localPart
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
      const parts = displayName.split(' ').filter(Boolean);
      const initials =
        parts.length >= 2
          ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
          : displayName.slice(0, 2).toUpperCase();

      const next: TeamMember = {
        id: `mem-${Date.now()}`,
        initials,
        avatarVariant: role === 'Admin' ? 'gold' : role === 'Maintainer' ? 'obsidian' : 'paper',
        name: displayName,
        email,
        handle: `@${localPart}`,
        providers: ['GH'],
        role,
        reviewsLabel: '0 PR · 0 Peer',
        lastActive: 'Invite sent',
        scope,
      };
      setMembers((prev) => [next, ...prev]);
      pushToast(`Invite sent to ${email}`, `${role} · ${scope}`);
    },
    [pushToast]
  );

  const updateMemberRole = useCallback(
    (memberId: string, role: MemberRole) => {
      setMembers((prev) =>
        prev.map((m) => (m.id === memberId ? { ...m, role } : m))
      );
      pushToast('Member role updated', `Assigned role: ${role}`);
    },
    [pushToast]
  );

  const approveLearning = useCallback(
    (id: string) => {
      setLearnings((prev) =>
        prev.map((l) => (l.id === id ? { ...l, approved: true } : l))
      );
      const item = learnings.find((l) => l.id === id);
      pushToast('Team Learning approved', item ? `${item.key} active on future reviews` : undefined);
    },
    [learnings, pushToast]
  );

  const togglePinLearning = useCallback(
    (id: string) => {
      setLearnings((prev) =>
        prev.map((l) => (l.id === id ? { ...l, pinned: !l.pinned } : l))
      );
      const item = learnings.find((l) => l.id === id);
      if (item) {
        pushToast(
          item.pinned ? `Unpinned ${item.key}` : `Pinned ${item.key} org-wide`,
          item.pinned ? 'Scoped back to repository level' : 'Applied to all 14 connected repositories'
        );
      }
    },
    [learnings, pushToast]
  );

  const updateLearningDescription = useCallback(
    (id: string, description: string) => {
      setLearnings((prev) =>
        prev.map((l) => (l.id === id ? { ...l, description } : l))
      );
      pushToast('Team Learning updated', 'Saved to .gitrabbit.yaml memory');
    },
    [pushToast]
  );

  const toggleRepoFlag = useCallback(
    (id: string, flag: 'autoPr' | 'hiddenScans' | 'specCheck') => {
      setRepos((prev) =>
        prev.map((repo) => {
          if (repo.id !== id) return repo;
          const nextVal = !repo[flag];
          const updated: RepositoryRecord = {
            ...repo,
            [flag]: nextVal,
            ...(flag === 'specCheck'
              ? { specProvider: nextVal ? (repo.specProvider === 'Off' ? 'Jira' : repo.specProvider) : 'Off' }
              : {}),
          };
          const flagLabel =
            flag === 'autoPr' ? 'Auto PR' : flag === 'hiddenScans' ? 'Hidden Scans' : 'Spec Check';
          pushToast(`${repo.shortName}: ${flagLabel} ${nextVal ? 'enabled' : 'disabled'}`);
          return updated;
        })
      );
    },
    [pushToast]
  );

  const addRepository = useCallback(
    ({ name, provider, isOss }: { name: string; provider: GitProvider; isOss?: boolean }) => {
      const clean = name
        .replace(/^ssh:\/\/[^/]+\//, '')
        .replace(/^https?:\/\/[^/]+\//, '')
        .replace(/\.git$/, '')
        .trim();
      const shortName = clean.split('/').pop() || clean || 'new-repo';
      const displayName = clean.includes('/') ? clean : `acme/${shortName}`;
      const labelMap: Record<GitProvider, string> = {
        github: 'GitHub',
        gitlab: 'GitLab',
        bitbucket: 'Bitbucket',
        generic: 'Generic Git',
      };
      const newRepo: RepositoryRecord = {
        id: `repo-${Date.now()}`,
        name: displayName,
        shortName,
        isOss,
        provider,
        providerLabel: labelMap[provider],
        indexStatus: 'syncing',
        indexDetail: 'Syncing AST…',
        autoPr: true,
        hiddenScans: provider === 'generic',
        specCheck: !isOss,
        specProvider: isOss ? 'Off' : 'Jira',
        reviews: 0,
      };
      setRepos((prev) => [newRepo, ...prev]);
      setSelectedYamlRepo(shortName);
      pushToast(`Connected ${displayName}`, `${labelMap[provider]} · AST indexing started`);
    },
    [pushToast]
  );

  const setReviewProfile = useCallback(
    (profile: ReviewProfile) => {
      setReviewProfileState(profile);
      pushToast(`Review profile: ${profile}`, 'Synced across .gitrabbit.yaml previews');
    },
    [pushToast]
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      workspace,
      workspaces: WORKSPACES,
      setWorkspaceById,
      timeframe,
      setTimeframe,
      coins,
      weeklyBurn,
      autoReload,
      setAutoReload,
      topUpCoins,
      ledger,
      prReviews: INITIAL_PR_REVIEWS,
      appliedPatches,
      applyPatch,
      members,
      inviteMember,
      updateMemberRole,
      learnings,
      approveLearning,
      togglePinLearning,
      updateLearningDescription,
      repos,
      toggleRepoFlag,
      addRepository,
      selectedYamlRepo,
      setSelectedYamlRepo,
      commandOpen,
      setCommandOpen,
      connectModalOpen,
      setConnectModalOpen,
      settingsOpen,
      setSettingsOpen,
      reviewProfile,
      setReviewProfile,
      notifications,
      unreadCount,
      markAllNotificationsRead,
      toasts,
      pushToast,
      dismissToast,
    }),
    [
      workspace,
      setWorkspaceById,
      timeframe,
      coins,
      autoReload,
      setAutoReload,
      topUpCoins,
      ledger,
      appliedPatches,
      applyPatch,
      members,
      inviteMember,
      updateMemberRole,
      learnings,
      approveLearning,
      togglePinLearning,
      updateLearningDescription,
      repos,
      toggleRepoFlag,
      addRepository,
      selectedYamlRepo,
      commandOpen,
      connectModalOpen,
      settingsOpen,
      reviewProfile,
      setReviewProfile,
      notifications,
      unreadCount,
      markAllNotificationsRead,
      toasts,
      pushToast,
      dismissToast,
    ]
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used within WorkspaceProvider');
  }
  return ctx;
}
