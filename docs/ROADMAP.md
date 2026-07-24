# Gitora.md Roadmap

## Phase 0 — Foundation (Completed)

- Create repository
- Configure Next.js, TypeScript, Tailwind CSS, and pnpm
- Configure linting, formatting, and tests
- Add project documentation & community files

## Phase 1 — MVP (Completed)

- Landing page & template gallery
- Profile form & Technology selector with 34 items
- 7-step builder pipeline (`Template` → `Profile` → `Tech Stack` → `Projects` → `Social` → `Layout` → `Preview & Export`)
- Copy action & download `README.md`
- Local storage draft persistence & corrupted draft recovery
- Light and dark UI modes

## Phase 6A — Block Architecture & Reference Redesigns (Completed)

- Pure Markdown block architecture (`src/lib/markdown-blocks/`)
- Reference redesigns for `Centered`, `Technical`, and `Creative` templates
- Standardized SVG asset generator and automated security tests

## Phase 6B — Multi-Provider System, Environment Module & 10 Template Redesigns (Completed)

- **Centralized Environment Module (`src/config/env.ts`)**: Zod-validated public and server-only environment parsing with strict HTTPS asset base URL validation and graceful provider degradation.
- **5 Presentation Modes**: `text`, `code-pills` (default network-free), `gitora-icons`, `skill-icons`, and `shields`.
- **10 Template Structural Redesigns**: Distinct structural identities for `minimal`, `modern`, `professional`, `compact`, `centered`, `technical`, `creative`, `open-source`, `portfolio`, `community`.
- **Shared Mini-Preview Component (`src/components/templates/template-mini-preview.tsx`)**: Reusable visual mock preview across builder and gallery without remote image dependencies.
- **Documentation & Legal Notices**: `.env.example`, `THIRD_PARTY_NOTICES.md`, `docs/ICON_SOURCES.md`, `docs/TEMPLATE_SPEC.md`.

## Release Definition

The MVP is ready when:

- A user can complete the 7-step flow without assistance.
- All 10 templates generate clean, GitHub-compatible Markdown.
- Network-free mode works by default without external HTTP calls.
- Copy and download outputs match rendered previews exactly.
- Quality gates (`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm test:e2e`) pass with 0 errors.
