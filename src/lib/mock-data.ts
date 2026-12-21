export type Timeframe = '7d' | '30d' | '90d';
export type GitProvider = 'github' | 'gitlab' | 'bitbucket' | 'generic';
export type MemberRole = 'Admin' | 'Maintainer' | 'Reviewer';
export type ReviewCategory = 'action' | 'drift' | 'peer' | 'hidden';
export type LedgerKind = 'pr' | 'peer' | 'hidden' | 'topup';
export type YamlSectionKey = 'learnings' | 'paths' | 'agents' | 'sast';

export interface WorkspaceOption {
  id: string;
  name: string;
  seats: number;
  plan: string;
  role: string;
}

export interface KpiCardData {
  id: string;
  label: string;
  value: string;
  delta: string;
  deltaTone: 'pass' | 'muted' | 'warning';
  detail: string;
  nowrapValue?: boolean;
}

export interface DiffLine {
  lineNo: number;
  type: 'context' | 'del' | 'add';
  content: string;
}

export interface PullRequestReview {
  id: string;
  priority: 'P0' | 'P1' | 'P2';
  title: string;
  ref: string;
  repo: string;
  provider: GitProvider;
  author: string;
  isAgent: boolean;
  reviewType: string;
  categories: ReviewCategory[];
  findingsLabel: string;
  findingsTone: 'warning' | 'critical' | 'live' | 'pass';
  specVerdict: string;
  specTone: 'aligned' | 'drift';
  meterLabel: string;
  meterTone: 'default' | 'oss';
  duration: string;
  // Inline diff & @gitrabbit callout
  diffFile: string;
  additions: number;
  deletions: number;
  diffLines: DiffLine[];
  botSeverity: 'High' | 'Critical' | 'Medium' | 'Info';
  specId: string;
  calloutText: string;
  calloutMeta: string[];
  patchSummary: string;
  askReply: string;
}

export interface LedgerEntry {
  id: string;
  timestamp: string;
  eventId: string;
  repository: string;
  reviewType: string;
  kind: LedgerKind;
  badgeStyle: 'default' | 'gold' | 'oss' | 'muted' | 'topup';
  coinsDelta: number;
  balanceAfter: number;
  traceHref?: string;
  invoiceId?: string;
  traceSummary?: string;
}

export interface TeamMember {
  id: string;
  initials: string;
  avatarVariant: 'obsidian' | 'gold' | 'paper' | 'paper-hover' | 'muted';
  name: string;
  email: string;
  handle: string;
  providers: Array<'GH' | 'GL' | 'BB' | 'SSH'>;
  role: MemberRole;
  reviewsLabel: string;
  lastActive: string;
  scope?: string;
}

export interface TeamLearning {
  id: string;
  key: string;
  source: string;
  description: string;
  pinned: boolean;
  approved: boolean;
}

export interface RepositoryRecord {
  id: string;
  name: string;
  shortName: string;
  isOss?: boolean;
  provider: GitProvider;
  providerLabel: string;
  indexStatus: 'indexed' | 'syncing';
  indexDetail: string;
  autoPr: boolean;
  hiddenScans: boolean;
  specCheck: boolean;
  specProvider: 'Jira' | 'Linear' | 'Off';
  reviews: number;
}

export interface YamlSnippetLine {
  key: string;
  value: string;
  comment?: string;
}

export interface SparklineDay {
  day: string;
  fullDay: string;
  coins: number;
  heightPct: number;
  highlight?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  meta: string;
  time: string;
  tone: 'warning' | 'pass' | 'critical' | 'info';
  unread: boolean;
}

export const WORKSPACES: WorkspaceOption[] = [
  { id: 'acme', name: 'Acme Engineering', seats: 12, plan: 'Enterprise', role: 'Admin' },
  { id: 'acme-oss', name: 'Acme Open Source', seats: 28, plan: 'OSS Free', role: 'Maintainer' },
  { id: 'payments-lab', name: 'Payments Core Lab', seats: 6, plan: 'Power Pack', role: 'Admin' },
];

export const KPI_BY_TIMEFRAME: Record<Timeframe, KpiCardData[]> = {
  '7d': [
    {
      id: 'reviews',
      label: 'PR reviews completed',
      value: '148',
      delta: '+18% vs last 7d',
      deltaTone: 'pass',
      detail: '96 Auto PR · 34 Peer Assisted · 18 Hidden/Background',
    },
    {
      id: 'turnaround',
      label: 'Median turnaround',
      value: '38s',
      delta: 'Target < 45s',
      deltaTone: 'muted',
      detail: '40+ SAST & AST checks · 0B retained',
    },
    {
      id: 'findings',
      label: 'Findings & spec verdicts',
      value: '42 caught',
      delta: '6 Crit · 14 High · 22 Med',
      deltaTone: 'warning',
      detail: '94% spec-aligned (Jira/Linear)',
      nowrapValue: true,
    },
    {
      id: 'burn',
      label: 'Rabbit Coin burn rate',
      value: '12.4 / wk',
      delta: '{COINS} remaining',
      deltaTone: 'muted',
      detail: 'Dynamic metering · 3 OSS repos free (0 coins)',
      nowrapValue: true,
    },
  ],
  '30d': [
    {
      id: 'reviews',
      label: 'PR reviews completed',
      value: '612',
      delta: '+24% vs last 30d',
      deltaTone: 'pass',
      detail: '401 Auto PR · 138 Peer Assisted · 73 Hidden/Background',
    },
    {
      id: 'turnaround',
      label: 'Median turnaround',
      value: '36s',
      delta: 'Target < 45s',
      deltaTone: 'muted',
      detail: '40+ SAST & AST checks · 0B retained',
    },
    {
      id: 'findings',
      label: 'Findings & spec verdicts',
      value: '169 caught',
      delta: '19 Crit · 58 High · 92 Med',
      deltaTone: 'warning',
      detail: '96% spec-aligned (Jira/Linear)',
      nowrapValue: true,
    },
    {
      id: 'burn',
      label: 'Rabbit Coin burn rate',
      value: '11.9 / wk',
      delta: '{COINS} remaining',
      deltaTone: 'muted',
      detail: 'Dynamic metering · 3 OSS repos free (0 coins)',
      nowrapValue: true,
    },
  ],
  '90d': [
    {
      id: 'reviews',
      label: 'PR reviews completed',
      value: '1,842',
      delta: '+31% vs last 90d',
      deltaTone: 'pass',
      detail: '1,194 Auto PR · 429 Peer Assisted · 219 Hidden/Background',
    },
    {
      id: 'turnaround',
      label: 'Median turnaround',
      value: '39s',
      delta: 'Target < 45s',
      deltaTone: 'muted',
      detail: '40+ SAST & AST checks · 0B retained',
    },
    {
      id: 'findings',
      label: 'Findings & spec verdicts',
      value: '496 caught',
      delta: '52 Crit · 171 High · 273 Med',
      deltaTone: 'warning',
      detail: '95% spec-aligned (Jira/Linear)',
      nowrapValue: true,
    },
    {
      id: 'burn',
      label: 'Rabbit Coin burn rate',
      value: '13.1 / wk',
      delta: '{COINS} remaining',
      deltaTone: 'muted',
      detail: 'Dynamic metering · 3 OSS repos free (0 coins)',
      nowrapValue: true,
    },
  ],
};

export const INITIAL_PR_REVIEWS: PullRequestReview[] = [
  {
    id: 'pr-418',
    priority: 'P0',
    title: 'Idempotency guard on Stripe charge retry',
    ref: 'PR #418',
    repo: 'billing-api',
    provider: 'github',
    author: 'm.chen',
    isAgent: false,
    reviewType: 'PR Review',
    categories: ['action'],
    findingsLabel: '2 High · 1 Med',
    findingsTone: 'warning',
    specVerdict: 'ENG-214 Aligned',
    specTone: 'aligned',
    meterLabel: '0.8 coins',
    meterTone: 'default',
    duration: '34s',
    diffFile: 'src/billing/charge.ts',
    additions: 42,
    deletions: 6,
    diffLines: [
      { lineNo: 41, type: 'context', content: 'export async function retryCharge(invoiceId: string) {' },
      { lineNo: 42, type: 'del', content: '- return stripe.charges.create({ invoice: invoiceId });' },
      { lineNo: 42, type: 'add', content: '+ const key = `charge_${invoiceId}_${attempt}`;' },
      { lineNo: 43, type: 'add', content: '+ return stripe.charges.create({ invoice: invoiceId }, { idempotencyKey: key });' },
      { lineNo: 44, type: 'context', content: '}' },
    ],
    botSeverity: 'High',
    specId: 'ENG-214',
    calloutText:
      '`attempt` is scoped per worker memory. If the pod restarts mid-retry, a fresh `attempt=1` risks duplicate Stripe charges. Derive the key from `invoice.retry_token`.',
    calloutMeta: ['Code graph · 3 callers traced', 'Spec · ENG-214'],
    patchSummary: 'Replaced worker-local `attempt` with deterministic `invoice.retry_token` key.',
    askReply:
      'Traced callers in `retryWorker.ts`, `dunningJob.ts`, and `manualReplay.ts`. All three load `invoice.retry_token` from Postgres inside the same transaction—safe to use directly.',
  },
  {
    id: 'mr-109',
    priority: 'P1',
    title: 'Validate JWT audience claim in OAuth callback',
    ref: 'MR #109',
    repo: 'auth-service',
    provider: 'gitlab',
    author: 'cursor-agent',
    isAgent: true,
    reviewType: 'PR Review',
    categories: ['action'],
    findingsLabel: '1 Crit · 1 High',
    findingsTone: 'critical',
    specVerdict: 'SEC-88 Aligned',
    specTone: 'aligned',
    meterLabel: '1.1 coins',
    meterTone: 'default',
    duration: '41s',
    diffFile: 'src/oauth/callback.ts',
    additions: 28,
    deletions: 9,
    diffLines: [
      { lineNo: 112, type: 'context', content: 'export function verifyIdToken(token: string) {' },
      { lineNo: 113, type: 'del', content: '- return jwt.verify(token, jwksKey, { issuer: OIDC_ISS });' },
      { lineNo: 113, type: 'add', content: '+ return jwt.verify(token, jwksKey, {' },
      { lineNo: 114, type: 'add', content: '+   issuer: OIDC_ISS, audience: CLIENT_AUD_LIST,' },
      { lineNo: 115, type: 'add', content: '+ });' },
      { lineNo: 116, type: 'context', content: '}' },
    ],
    botSeverity: 'Critical',
    specId: 'SEC-88',
    calloutText:
      '`CLIENT_AUD_LIST` accepts any string when parsed from env without trimming empty entries. If `OIDC_AUD` ends with a comma, `""` passes strict match. Filter falsy values before minting.',
    calloutMeta: ['Team Learning · jwt-aud-strict', 'Spec · SEC-88'],
    patchSummary: 'Sanitized `CLIENT_AUD_LIST` with `.map(s => s.trim()).filter(Boolean)`.',
    askReply:
      'SEC-88 requires exact non-empty `aud` array match before session cookie issuance. Filtering blank entries closes the trailing-comma bypass while preserving multi-tenant client IDs.',
  },
  {
    id: 'pr-421',
    priority: 'P1',
    title: 'Backfill invoice ledger cursor pagination',
    ref: 'PR #421',
    repo: 'billing-api',
    provider: 'github',
    author: 'claude-code',
    isAgent: true,
    reviewType: 'Peer Review',
    categories: ['drift', 'peer'],
    findingsLabel: 'AST 14s…',
    findingsTone: 'live',
    specVerdict: 'DATA-290 Drift',
    specTone: 'drift',
    meterLabel: '0.6 coins',
    meterTone: 'default',
    duration: '14s',
    diffFile: 'src/ledger/paginate.ts',
    additions: 64,
    deletions: 19,
    diffLines: [
      { lineNo: 24, type: 'context', content: 'export async function listEntries(cursor?: string) {' },
      { lineNo: 25, type: 'del', content: '- return db.ledger.findMany({ take: 50, orderBy: { id: "asc" } });' },
      { lineNo: 25, type: 'add', content: '+ return db.ledger.findMany({' },
      { lineNo: 26, type: 'add', content: '+   take: 100, cursor: cursor ? { id: cursor } : undefined,' },
      { lineNo: 27, type: 'add', content: '+   orderBy: { created_at: "desc" },' },
      { lineNo: 28, type: 'add', content: '+ });' },
    ],
    botSeverity: 'High',
    specId: 'DATA-290',
    calloutText:
      'Spec drift detected: Linear ticket DATA-290 specifies stable composite ordering `(created_at, id)` to avoid skipping rows sharing the same millisecond timestamp during backfill.',
    calloutMeta: ['Code graph · 2 consumers', 'Drift · DATA-290'],
    patchSummary: 'Added `id: "desc"` tie-breaker to `orderBy` matching DATA-290 cursor spec.',
    askReply:
      'The composite index `idx_ledger_created_id` already exists in migration `20261104_ledger_cursor.sql`. Adding `id: "desc"` keeps it an index-only scan.',
  },
  {
    id: 'pr-84',
    priority: 'P2',
    title: 'Debounce webhook retry queue worker',
    ref: 'PR #84',
    repo: 'core-web',
    provider: 'bitbucket',
    author: 'devin-ai',
    isAgent: true,
    reviewType: 'PR Review',
    categories: [],
    findingsLabel: '2 Med',
    findingsTone: 'pass',
    specVerdict: 'ENG-229 Aligned',
    specTone: 'aligned',
    meterLabel: '0 OSS',
    meterTone: 'oss',
    duration: '29s',
    diffFile: 'src/webhooks/queue.ts',
    additions: 18,
    deletions: 7,
    diffLines: [
      { lineNo: 58, type: 'context', content: 'export function scheduleRetry(deliveryId: string, ms = 1500) {' },
      { lineNo: 59, type: 'del', content: '- timers.set(deliveryId, setTimeout(() => flush(deliveryId), ms));' },
      { lineNo: 59, type: 'add', content: '+ clearTimeout(timers.get(deliveryId));' },
      { lineNo: 60, type: 'add', content: '+ timers.set(deliveryId, setTimeout(() => flush(deliveryId), ms));' },
      { lineNo: 61, type: 'context', content: '}' },
    ],
    botSeverity: 'Medium',
    specId: 'ENG-229',
    calloutText:
      'Clean debounce guard. Consider deleting `deliveryId` from `timers` inside the `flush` `finally` block so long-lived worker processes do not accumulate dead keys.',
    calloutMeta: ['OSS Repo · 0 coins', 'Spec · ENG-229'],
    patchSummary: 'Added `timers.delete(deliveryId)` in `finally` to prevent map growth.',
    askReply:
      'Under peak bursts (~400 deliveries/min), retaining cleared timer IDs in memory adds ~2.4 MB/day. Removing keys inside `finally` keeps the Map bounded to in-flight jobs.',
  },
  {
    id: 'scan-19',
    priority: 'P2',
    title: 'Nightly AST dependency & secrets sweep',
    ref: 'SCAN #19',
    repo: 'infra-git',
    provider: 'generic',
    author: 'gitrabbit-bot',
    isAgent: false,
    reviewType: 'Hidden Scan',
    categories: ['hidden'],
    findingsLabel: '1 High · 3 Med',
    findingsTone: 'warning',
    specVerdict: 'INF-14 Aligned',
    specTone: 'aligned',
    meterLabel: '0.4 coins',
    meterTone: 'default',
    duration: '44s',
    diffFile: 'terraform/iam/webhooks.tf',
    additions: 12,
    deletions: 4,
    diffLines: [
      { lineNo: 19, type: 'context', content: 'resource "aws_iam_role_policy" "webhook_signer" {' },
      { lineNo: 20, type: 'del', content: '-   actions = ["kms:*"]' },
      { lineNo: 20, type: 'add', content: '+   actions = ["kms:Sign", "kms:GetPublicKey"]' },
      { lineNo: 21, type: 'context', content: '  resources = [aws_kms_key.webhook.arn]' },
      { lineNo: 22, type: 'context', content: '}' },
    ],
    botSeverity: 'High',
    specId: 'INF-14',
    calloutText:
      'Wildcard `kms:*` grants key deletion and policy mutation on the webhook signing key. Scope strictly to `kms:Sign` and `kms:GetPublicKey` to satisfy least-privilege check INF-14.',
    calloutMeta: ['Gitleaks + Trivy SCA', 'Spec · INF-14'],
    patchSummary: 'Narrowed IAM policy actions from `kms:*` to signing-only actions.',
    askReply:
      'Checked Terraform state and runtime callers — the signer pod invokes only `kms:Sign` during HMAC rotation and `kms:GetPublicKey` on startup.',
  },
];

export const INITIAL_LEDGER: LedgerEntry[] = [
  {
    id: 'led-418',
    timestamp: 'Dec 20, 14:32',
    eventId: 'PR #418',
    repository: 'billing-api',
    reviewType: 'PR Review',
    kind: 'pr',
    badgeStyle: 'default',
    coinsDelta: -0.8,
    balanceAfter: 84.5,
    traceHref: '#trace-418',
    traceSummary: 'AST 1,420 nodes · 0.4c diff graph · 0.2c ENG-214 spec check · 0.2c 40+ SAST + patch.',
  },
  {
    id: 'led-109',
    timestamp: 'Dec 20, 13:50',
    eventId: 'MR #109',
    repository: 'auth-service',
    reviewType: 'PR Review',
    kind: 'pr',
    badgeStyle: 'default',
    coinsDelta: -1.1,
    balanceAfter: 85.3,
    traceHref: '#trace-109',
    traceSummary: 'AST 2,080 nodes · 0.6c caller graph · 0.2c SEC-88 spec check · 0.3c Semgrep + patch.',
  },
  {
    id: 'led-421',
    timestamp: 'Dec 20, 12:14',
    eventId: 'PR #421',
    repository: 'billing-api',
    reviewType: 'Peer Review',
    kind: 'peer',
    badgeStyle: 'gold',
    coinsDelta: -0.6,
    balanceAfter: 86.4,
    traceHref: '#trace-421',
    traceSummary: 'Peer review assist · 0.3c pagination diff · 0.2c DATA-290 drift check · 0.1c summary.',
  },
  {
    id: 'led-84',
    timestamp: 'Dec 20, 10:05',
    eventId: 'PR #84',
    repository: 'core-web (OSS)',
    reviewType: 'Public OSS',
    kind: 'pr',
    badgeStyle: 'oss',
    coinsDelta: 0.0,
    balanceAfter: 87.0,
    traceHref: '#trace-84',
    traceSummary: 'Public open-source repository exemption applied — full review billed at 0.0 coins.',
  },
  {
    id: 'led-19',
    timestamp: 'Dec 20, 03:00',
    eventId: 'SCAN #19',
    repository: 'infra-git',
    reviewType: 'Hidden Scan',
    kind: 'hidden',
    badgeStyle: 'muted',
    coinsDelta: -0.4,
    balanceAfter: 87.0,
    traceHref: '#trace-19',
    traceSummary: 'Scheduled nightly background sweep · Gitleaks, Trivy, Terraform IAM least-privilege check.',
  },
  {
    id: 'led-pack-100',
    timestamp: 'Dec 14, 09:18',
    eventId: 'PACK-100',
    repository: 'Power Pack ($30)',
    reviewType: 'Top-up',
    kind: 'topup',
    badgeStyle: 'topup',
    coinsDelta: 100.0,
    balanceAfter: 104.2,
    invoiceId: 'INV-2026-12',
  },
];

export const SPARKLINE_7D: SparklineDay[] = [
  { day: 'M', fullDay: 'Monday', coins: 1.1, heightPct: 37 },
  { day: 'T', fullDay: 'Tuesday', coins: 1.8, heightPct: 62 },
  { day: 'W', fullDay: 'Wednesday', coins: 2.6, heightPct: 87 },
  { day: 'T', fullDay: 'Thursday', coins: 1.5, heightPct: 50 },
  { day: 'F', fullDay: 'Friday', coins: 3.1, heightPct: 100, highlight: true },
  { day: 'S', fullDay: 'Saturday', coins: 0.9, heightPct: 26 },
  { day: 'S', fullDay: 'Sunday', coins: 1.4, heightPct: 38 },
];

export const INITIAL_MEMBERS: TeamMember[] = [
  {
    id: 'mem-1',
    initials: 'AM',
    avatarVariant: 'obsidian',
    name: 'Alex Morgan',
    email: 'alex@acme.dev',
    handle: '@amorgan',
    providers: ['GH', 'GL'],
    role: 'Admin',
    reviewsLabel: '38 PR · 24 Peer',
    lastActive: 'Online now',
  },
  {
    id: 'mem-2',
    initials: 'MC',
    avatarVariant: 'gold',
    name: 'Maya Chen',
    email: 'm.chen@acme.dev',
    handle: '@m.chen',
    providers: ['GH'],
    role: 'Maintainer',
    reviewsLabel: '52 PR · 31 Peer',
    lastActive: '4m ago',
  },
  {
    id: 'mem-3',
    initials: 'RK',
    avatarVariant: 'paper',
    name: 'Rohan Kapoor',
    email: 'r.kapoor@acme.dev',
    handle: '@rkapoor',
    providers: ['GL', 'SSH'],
    role: 'Admin',
    reviewsLabel: '29 PR · 19 Peer',
    lastActive: '1h ago',
  },
  {
    id: 'mem-4',
    initials: 'ER',
    avatarVariant: 'paper-hover',
    name: 'Elena Rostova',
    email: 'elena@acme.dev',
    handle: '@erostova',
    providers: ['BB'],
    role: 'Maintainer',
    reviewsLabel: '19 PR · 14 Peer',
    lastActive: '3h ago',
  },
  {
    id: 'mem-5',
    initials: 'MV',
    avatarVariant: 'muted',
    name: 'Marcus Vance',
    email: 'm.vance@acme.dev',
    handle: '@mvance',
    providers: ['GH'],
    role: 'Reviewer',
    reviewsLabel: '10 PR · 12 Peer',
    lastActive: 'Yesterday',
  },
];

export const INITIAL_LEARNINGS: TeamLearning[] = [
  {
    id: 'lrn-1',
    key: 'idempotency-key',
    source: 'Captured from PR #418 · m.chen',
    description: 'Derive Stripe retry idempotency keys from `invoice.retry_token`, never worker memory.',
    pinned: false,
    approved: false,
  },
  {
    id: 'lrn-2',
    key: 'jwt-aud-strict',
    source: 'MR #109 · r.kapoor',
    description: 'Enforce exact `aud` claim array match on OAuth2 callbacks before session mint.',
    pinned: true,
    approved: true,
  },
];

export const INITIAL_REPOS: RepositoryRecord[] = [
  {
    id: 'repo-1',
    name: 'acme/billing-api',
    shortName: 'billing-api',
    provider: 'github',
    providerLabel: 'GitHub',
    indexStatus: 'indexed',
    indexDetail: 'Indexed · 1,420 files',
    autoPr: true,
    hiddenScans: true,
    specCheck: true,
    specProvider: 'Jira',
    reviews: 64,
  },
  {
    id: 'repo-2',
    name: 'acme/core-web',
    shortName: 'core-web',
    isOss: true,
    provider: 'github',
    providerLabel: 'GitHub',
    indexStatus: 'indexed',
    indexDetail: 'Indexed · 980 files',
    autoPr: true,
    hiddenScans: false,
    specCheck: true,
    specProvider: 'Linear',
    reviews: 41,
  },
  {
    id: 'repo-3',
    name: 'acme/auth-service',
    shortName: 'auth-service',
    provider: 'gitlab',
    providerLabel: 'GitLab',
    indexStatus: 'indexed',
    indexDetail: 'Indexed · 640 files',
    autoPr: true,
    hiddenScans: true,
    specCheck: true,
    specProvider: 'Jira',
    reviews: 29,
  },
  {
    id: 'repo-4',
    name: 'acme/infra-git',
    shortName: 'infra-git',
    provider: 'generic',
    providerLabel: 'Generic Git',
    indexStatus: 'syncing',
    indexDetail: 'Syncing AST…',
    autoPr: false,
    hiddenScans: true,
    specCheck: false,
    specProvider: 'Off',
    reviews: 14,
  },
];

export const YAML_SNIPPETS: Record<YamlSectionKey, YamlSnippetLine[]> = {
  learnings: [
    { key: 'reviews:', value: '' },
    { key: '  profile:', value: '"assertive"' },
    { key: '  team_learnings:', value: 'true', comment: '# 24 org-wide rules active' },
    { key: '  learnings_scope:', value: '["idempotency-key", "jwt-aud-strict"]' },
    { key: 'spec_verification:', value: '' },
    { key: '  providers:', value: '["jira", "linear"]' },
    { key: '  fail_on_spec_drift:', value: 'true' },
    { key: 'security:', value: '' },
    { key: '  zero_retention:', value: 'true' },
  ],
  paths: [
    { key: 'path_instructions:', value: '' },
    { key: '  - path:', value: '"src/billing/**"' },
    { key: '    instructions:', value: '"Require idempotencyKey on all Stripe writes"' },
    { key: '    ast_callers_depth:', value: '3' },
    { key: '  - path:', value: '"src/auth/**"' },
    { key: '    instructions:', value: '"Verify JWT aud & iss before session mint"' },
    { key: '    require_peer_review:', value: 'true' },
  ],
  agents: [
    { key: 'coding_agents:', value: '' },
    { key: '  cursor_agent:', value: '"strict-ast-and-spec"' },
    { key: '  claude_code:', value: '"require-unit-test-diff"' },
    { key: '  devin_ai:', value: '"block-unverified-migrations"' },
    { key: '  auto_patch_pr:', value: 'false', comment: '# require human ⌘↵ apply' },
  ],
  sast: [
    { key: 'analyzers:', value: '' },
    { key: '  enabled:', value: 'true', comment: '# 40+ SAST & AST checks' },
    { key: '  semgrep_rules:', value: '["owasp-top-10", "stripe-pci"]' },
    { key: '  gitleaks:', value: '"block-on-secret"' },
    { key: '  trivy_sca:', value: '"high-and-critical"' },
  ],
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Critical finding on MR #109',
    meta: 'auth-service · SEC-88 JWT audience validation',
    time: '12m ago',
    tone: 'critical',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Spec drift detected on PR #421',
    meta: 'billing-api · Linear DATA-290 cursor order',
    time: '24m ago',
    tone: 'warning',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'Team Learning captured',
    meta: 'idempotency-key awaiting approval from PR #418',
    time: '1h ago',
    tone: 'pass',
    unread: false,
  },
];
