# Gitora.md

Gitora.md is a privacy-first, open-source GitHub Profile README generator built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Overview

Gitora.md allows software engineers, maintainers, students, and advocates to create clean, modern, accessible, and GitHub-compatible Profile READMEs without writing Markdown manually.

All profile data remains **100% local to your browser** in `localStorage`. No databases, accounts, tracking scripts, or paid APIs are required.

## Features

- **7-Step Builder Flow**: Structured progressive pipeline (`Template` → `Profile` → `Tech Stack` → `Projects` → `Social` → `Layout` → `Preview & Export`).
- **10 Redesigned Templates**: Curated, structurally distinct layouts categorized into `Minimal`, `Professional`, `Portfolio`, and `Community`.
- **Multi-Provider Technology Icon System**: 5 presentation modes (`text`, `code-pills`, `gitora-icons`, `skill-icons`, `shields`) with automatic URL-length chunking, theme toggles, and zero-network default fallback.
- **Centralized Environment Validation**: Typed Zod environment parsing module (`src/config/env.ts`) with strict HTTPS asset base URL validation and graceful provider degradation.
- **Technology Selector**: Curated catalog of 34 technologies with 5-tier ranked search (`exact` → `prefix` → `alias` → `substring`), category filtering, and provider presentation controls.
- **GitHub-Style Preview**: Sanitized Markdown rendering engine powered by `react-markdown`, `remark-gfm`, `rehype-raw`, and `rehype-sanitize`.
- **Accessible Layout Customization**: Keyboard-operable section visibility toggles and `Move Up` / `Move Down` reordering controls with `aria-live` screen-reader announcements.
- **One-Click Export**: Copy generated Markdown directly to your clipboard or download as a UTF-8 `README.md` file.
- **Local Draft Persistence**: Debounced `localStorage` auto-saving, versioned migration (v1 → v2), corrupted-draft recovery, and confirmation reset modal.
- **External Asset Disclosure**: Transparent notifications when remote image providers (Gitora SVGs, Skill Icons, Shields.io) are enabled, including estimated request counts and 1-click fallback to code-pills.
- **Theme Support**: Seamless light and dark mode toggle via `next-themes`.

---

## Template Inventory

Gitora.md includes ten distinct, GitHub-compatible README templates:

| Template ID | Name | Category | Primary Audience & Layout Highlights | Supported Presentations |
|---|---|---|---|---|
| `minimal` | Minimal | **Minimal** | Text-focused, clean headings, simple bullet points, no emojis. | `text`, `code-pills` |
| `compact` | Compact | **Minimal** | Ultra-concise single-screen profile layout. | `text`, `code-pills` |
| `modern` | Modern | **Minimal** | Blockquote headline, tech pills, and structured project cards. | `text`, `code-pills`, `shields` |
| `professional` | Professional | **Professional** | Recruiter-friendly formal tone with categorized tech stack. | `text`, `code-pills`, `shields` |
| `technical` | Technical | **Professional** | Terminal prompt hero, categorized tech stack, systems architecture. | `text`, `code-pills`, `gitora-icons`, `skill-icons`, `shields` |
| `centered` | Centered | **Portfolio** | Centered hero header with balanced visual layout. | `text`, `code-pills`, `gitora-icons`, `skill-icons`, `shields` |
| `portfolio` | Portfolio | **Portfolio** | Showcase-first layout highlighting top projects & demo links. | `text`, `code-pills`, `gitora-icons`, `skill-icons` |
| `creative` | Creative | **Portfolio** | Expressive layout for frontend engineers and UI coders. | `text`, `code-pills`, `gitora-icons`, `skill-icons`, `shields` |
| `open-source` | Open Source | **Community** | Repository-first hierarchy for maintainers & contributors. | `text`, `code-pills`, `shields` |
| `community` | Community | **Community** | Developer advocates, educators, and community mentors. | `text`, `code-pills`, `skill-icons`, `shields` |

---

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4 & Radix UI primitives
- **Form & Validation**: React Hook Form & Zod
- **Markdown & Sanitization**: `react-markdown`, `remark-gfm`, `rehype-raw`, `rehype-sanitize`, `github-markdown-css`
- **Testing**: Vitest, React Testing Library, Playwright E2E
- **Package Manager**: `pnpm`

---

## Getting Started

### Prerequisites

- **Node.js**: `^20.x` or `^22.x` / `24` (see `.nvmrc`)
- **pnpm**: `^9.x` or `^10.x`

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/manujayagunathilaka/gitora-md.git
cd gitora-md

# 2. Install dependencies
pnpm install

# 3. Copy environment configuration template
cp .env.example .env.local

# 4. Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Quality & Verification Commands

Gitora.md maintains 100% clean quality gates across linting, typechecking, unit tests, production builds, and Playwright E2E tests:

```bash
pnpm lint        # Run ESLint check
pnpm typecheck   # Run TypeScript strict typecheck
pnpm test        # Run Vitest unit & component tests
pnpm build       # Build Next.js production bundle (SSG prerendering)
pnpm test:e2e    # Run Playwright end-to-end tests
```

---

## Privacy & External Asset Policy

- **Local First**: Gitora.md operates completely in the browser. No profile inputs or metrics are sent over the network.
- **Network-Free Default**: The default technology presentation is `"code-pills"` (`externalAssets: "none"`), requiring zero remote HTTP requests.
- **Strict HTML Sanitization**: User inputs rendered in preview are sanitized using `rehype-sanitize` with a strict GitHub-compatible element whitelist.
- **External Remote Assets**: Remote image loading is restricted to allowlisted HTTPS hosts (`gitora-md.vercel.app`, `skillicons.dev`, `img.shields.io`, `cdn.jsdelivr.net`, `avatars.githubusercontent.com`).

---

## Security Policy

Security vulnerabilities should be reported privately to:
**manujaya.tech@gmail.com**

See [SECURITY.md](SECURITY.md) for details.

---

## Contributing

We welcome open-source contributions! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before submitting pull requests.

---

## License

This project is licensed under the [MIT License](LICENSE).
