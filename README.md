<p align="center">
  <img src="./public/mainlogo.png" alt="GitRabbit Logo" width="280" />
</p>

<h1 align="center">GitRabbit Engineering Workspace Dashboard</h1>

<p align="center">
  An architectural editorial SaaS dashboard for AI-powered pull request reviews, codebase-aware spec verification, Rabbit Coin metering, team RBAC, and repository orchestration.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-141413?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19-141413?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-141413?style=flat-square&logo=typescript&logoColor=3178C6" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-141413?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-F5C518?style=flat-square&labelColor=141413" alt="Framer Motion" />
</p>

---

## Design Language

Built in the **GitRabbit Architectural Editorial** design system:

- **Light Mode (default)**: Pure White (`#FFFFFF`) canvas, Warm Paper (`#FAF9F5`) chrome, crisp hairline borders, and tactile **Brand Yellow** (`#F5C518`) primary controls.
- **Dark Mode**: Deep matte `#111110` canvas, `#161513` sidebar & header chrome, `#1B1A17` elevated cards, `#0D0D0C` code wells, warm ivory (`#EFECE6`) ink, and high-contrast `#F5C518` accents.
- **Typography**: `Geist` (`400` / `500` / `600`) paired with `JetBrains Mono` (`tabular-nums`) for all telemetry, PR IDs, diffs, timestamps, balances, and keyboard shortcuts.
- **Motion**: Fast-out, gentle-settle architectural easing (`cubic-bezier(0.16, 1, 0.3, 1)`), sliding `layoutId` tab indicators, tactile button depression (`0 2px 0 #141413`), and zero bouncy springs or decorative pulsing dots.

---

## Key Features

### Four Complete Workspace Routes

| Route | Screen | Highlights |
| --- | --- | --- |
| `/` | **Workspace Overview** | 4-card telemetry strip (`7d` / `30d` / `90d`), interactive PR inspection workbench (`PR #418`, `MR #109`, `PR #421`, `PR #84`, `SCAN #19`) with live Matte Obsidian diff well, `@gitrabbit` callout, `Apply 1-click patch ⌘↵`, expandable `Ask @gitrabbit` prompt, Git providers hub, Coin burn & quick top-up panel, Team & access card, and `.gitrabbit.yaml` preview. |
| `/billing` | **Rabbit Coins & Billing** | Live animated wallet balance (`tabular-nums`), interactive 7-day burn sparkline with hover tooltips, Auto-reload toggle, 4-column Coin Pack grid featuring the Matte Obsidian **Power** card, dynamic metering tiles, and filterable ledger with expandable `Trace →` drawers. |
| `/team` | **Team & Roles** | Org summary with dynamic role counts, live inline teammate invite bar, RBAC members table with role filter tabs & action menus (assign role / copy handle), editable **Shared Team Learnings** callouts (`Approve`, `Edit`, `Pin org-wide`), and collaborative activity & Slack sync card. |
| `/repositories` | **Repositories & Git** | Git provider filter tabs, animated **Generic Git / SSH** quick-connect drawer, connected repositories table with animated switches (`Auto PR`, `Hidden Scans`, `Spec Check`) and `Configure` jump, plus an interactive 4-section `.gitrabbit.yaml` Workbench with syntax highlighting, `Validate YAML`, and `Commit to repo`. |

### Viewport-Locked Dual-Scroll Shell
- Fixed `h-[100dvh]` layout with **independent `overscroll-y-contain` scroll panes** for the left sidebar navigation and the main content area—scrolling the left menu never moves the main content, and vice versa.
- 3-zone Warm Paper sidebar with pinned Brand / Workspace Switcher, independently scrollable nav & indexed repositories list, and pinned Matte Obsidian Rabbit Coin wallet + user footer.
- Scroll-aware pinned `64px` top header with subtle depth elevation as content scrolls underneath.
- Slide-over **Workspace Settings** drawer syncing the default AI Review Profile (`Balanced` / `Assertive` / `Strict`) live across `.gitrabbit.yaml` previews.

### Signature Expanding Circular Theme Transition
- **Light Mode is the default** for all new visitors with a synchronous inline `<head>` script for zero flash-of-wrong-theme (FOUC) and full `localStorage` persistence (`gitrabbit-theme`).
- Powered by the native **View Transitions API** (`document.startViewTransition`) + GPU-accelerated `clip-path: circle(...)` animation (**560ms**, `cubic-bezier(0.22, 1, 0.36, 1)`) radiating outward from the exact center of the clicked theme toggle button—expanding Dark outward on Light → Dark and Light outward on Dark → Light.
- Includes overlap-click locking, `prefers-reduced-motion` support, a lightweight Web Animations fallback for unsupported browsers, and zero extra dependencies.

---

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `⌘K` / `Ctrl+K` | Open Command Palette (jump to pages, PRs, repos, theme, or settings) |
| `⌘↵` / `Ctrl+↵` | Apply 1-click patch on the currently selected PR |
| `G O` | Go to **Overview** (`/`) |
| `G R` | Go to **Repositories & Git** (`/repositories`) |
| `G T` | Go to **Team & Roles** (`/team`) |
| `G B` | Go to **Rabbit Coins & Billing** (`/billing`) |
| `ESC` | Close active modal, drawer, or dropdown |

---

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router) & React 19
- **Language**: TypeScript 5 (strict mode)
- **Styling**: [Tailwind CSS v3.4](https://tailwindcss.com/) + `@tailwindcss/forms` + CSS RGB custom properties
- **Motion**: [Framer Motion 12](https://www.framer.com/motion/) + native View Transitions & Web Animations APIs
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: `Geist` & `JetBrains Mono` via `next/font/google`

---

## Project Structure

```text
├── public/
│   ├── mainlogo.png              # Brand wordmark & mascot
│   └── rabbit-favicon.png        # Pixel-art mascot & favicon
├── src/
│   ├── app/
│   │   ├── billing/page.tsx      # Rabbit Coins & Billing route
│   │   ├── repositories/page.tsx # Repositories & Git route
│   │   ├── team/page.tsx         # Team & Roles route
│   │   ├── globals.css           # Light/dark tokens, scrollbars & view transition rules
│   │   ├── layout.tsx            # Fonts, zero-FOUC theme script & providers
│   │   └── page.tsx              # Workspace Overview route
│   ├── components/
│   │   ├── billing/              # WalletHeroBar, CoinPackGrid, CoinLedgerTable
│   │   ├── overview/             # TelemetryStrip, PRWorkbench, OperationalPanels, CollaborationStrip
│   │   ├── repositories/         # RepositoriesClient, RepositoriesTable, YamlWorkbench
│   │   ├── shell/                # WorkspaceShell, Sidebar, TopHeader
│   │   ├── team/                 # InviteMemberBar, MembersTable, TeamLearningsCard, SlackActivityCard
│   │   └── ui/                   # Reusable architectural primitives & drawers/modals
│   ├── context/
│   │   ├── ThemeContext.tsx      # Default-light theme manager + expanding circular reveal engine
│   │   └── WorkspaceContext.tsx  # Synchronized cross-route state, toasts & actions
│   └── lib/
│       ├── mock-data.ts          # Seeded PRs, diffs, ledger, members, repos & YAML snippets
│       ├── motion.ts             # Shared architectural easing curves & variants
│       └── utils.ts              # Extended tailwind-merge helper & formatters
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## Getting Started

```bash
# 1. Install dependencies
pnpm install

# 2. Start the development server
pnpm dev

# 3. Typecheck and create a production build
npx tsc --noEmit && pnpm build

# 4. Run the production build locally
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Branches

- `main` — Production-ready release branch
- `dev-point` — Active development checkpoint branch
