# Gitora.md Release Checklist

This document tracks release readiness for **Gitora.md v0.1.0**.

Status Key:
- `[x]` Passed / Verified
- `[ ]` Pending Manual Execution (by Maintainer upon launch)

---

## 1. Automated Quality Gates

- [x] **Lint**: `pnpm lint` passes with 0 errors and 0 warnings.
- [x] **Typecheck**: `pnpm typecheck` passes with 0 TypeScript errors.
- [x] **Unit & Component Tests**: `pnpm test` (153 unit & component tests across 38 test files) passes cleanly.
- [x] **Production Build**: `pnpm build` compiles Next.js production bundle (`● SSG` for all static routes and metadata image endpoints).
- [x] **E2E Tests**: `pnpm test:e2e` (48 Playwright E2E browser tests across 8 test files) passes cleanly.

---

## 2. Manual & Visual QA

- [x] **Landing Page (`/`)**: Hero section, workflow steps, skip link, and CTA links render correctly.
- [x] **Templates Gallery (`/templates`)**: All 10 template cards render with category filter tabs.
- [x] **Template Detail Pages (`/templates/[templateId]`)**: All 10 template detail pages render full previews, raw source views, and wide/narrow toggles.
- [x] **Builder Flow (`/builder`)**: Complete 7-step pipeline works without blocking errors.
- [x] **Light & Dark Themes**: UI components and Markdown previews adapt smoothly to theme switches.
- [x] **Keyboard Navigation**: Focus rings, skip link, tab controls, and dialog focus traps operate via keyboard.
- [x] **Responsive Layouts**: Tested viewports (320px, 375px, 390px, 768px, 1024px, 1440px) render without horizontal page overflow.
- [x] **Clipboard Export**: Copy button copies clean raw Markdown to clipboard.
- [x] **File Download**: Download button produces valid UTF-8 `README.md` file download.
- [x] **Local Draft Persistence**: Auto-saves debounced draft to `localStorage` and restores on reload.
- [x] **Reset Flow**: Confirmation reset modal clears draft and restores application defaults.
- [x] **404 Handling**: Invalid template IDs (e.g. `/templates/non-existent`) render 404 Not Found page.
- [x] **Social Sharing Metadata**: Open Graph, Twitter Cards (`summary_large_image`), and canonical metadata with custom `og-image.png` banner verified.

---

## 3. Hosted & Production Verification

- [x] **GitHub Actions CI**: `.github/workflows/ci.yml` hardened with frozen lockfile installation and status check context `CI / verify`.
- [x] **Vercel Production Deployment**: Production environment deployed at `https://gitora-md.vercel.app`.
- [x] **Actual Repository Links**: Repository link `https://github.com/manujayagunathilaka/gitora-md` verified live.
- [x] **Production Metadata**: Open Graph and Twitter card metadata render correctly in production.
- [x] **Product Screenshots**: 5 clean dark-mode screenshots created in `docs/assets/`.

---

## 4. Final Release Operations (Maintainer Execution Steps)

- [ ] **PR Merge**: Merge pull request into `main` branch.
- [ ] **Tag Version**: Create git tag `v0.1.0` (`git tag -a v0.1.0 -m "Release v0.1.0"`).
- [ ] **Push Tag**: Push tag to GitHub (`git push origin v0.1.0`).
- [ ] **GitHub Release**: Publish GitHub Release `v0.1.0` with release notes from `CHANGELOG.md`.
