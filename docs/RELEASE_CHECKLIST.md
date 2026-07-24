# Gitora.md Release Checklist

This document tracks release readiness for **Gitora.md v0.1.0**.

Status Key:
- `[x]` Passed / Verified
- `[ ]` Pending Verification

---

## 1. Automated Quality Gates

- [x] **Lint**: `pnpm lint` passes with 0 errors and 0 warnings.
- [x] **Typecheck**: `pnpm typecheck` passes with 0 TypeScript errors.
- [x] **Unit & Component Tests**: `pnpm test` (107 tests across 29 test files) passes cleanly.
- [x] **Production Build**: `pnpm build` compiles Next.js production bundle (`● SSG` for all 10 template routes).
- [x] **E2E Tests**: `pnpm test:e2e` (15 Playwright tests across 3 test files) passes cleanly.

---

## 2. Manual Local QA

- [x] **Landing Page (`/`)**: Hero section, workflow steps, skip link, and CTA links render correctly.
- [x] **Templates Gallery (`/templates`)**: All 10 template cards render with category filter tabs.
- [x] **Template Detail Pages (`/templates/[templateId]`)**: All 10 template detail pages render full previews, raw source views, and wide/narrow toggles.
- [x] **Builder Flow (`/builder`)**: Complete 7-step pipeline works without blocking errors.
- [x] **Light & Dark Themes**: UI components and Markdown previews adapt smoothly to theme switches.
- [x] **Keyboard Navigation**: Focus rings, skip link, tab controls, and dialog focus traps operate via keyboard.
- [x] **Responsive Layouts**: Tested viewports (320px, 375px, 390px, 768px, 1024px, 1440px) render without horizontal page overflow.
- [x] **Clipboard Export**: Copy button copies clean, un-sanitized raw Markdown to clipboard.
- [x] **File Download**: Download button produces valid UTF-8 `README.md` file download.
- [x] **Local Draft Persistence**: Auto-saves debounced draft to `localStorage` and restores on reload.
- [x] **Reset Flow**: Confirmation reset modal clears draft and restores application defaults.
- [x] **404 Handling**: Invalid template IDs (e.g. `/templates/non-existent`) render 404 Not Found page.

---

## 3. Hosted Verification (Pending GitHub & Vercel Connection)

- [ ] **GitHub Actions CI**: First push to `main` executes `.github/workflows/ci.yml` cleanly.
- [ ] **Vercel Preview Deployment**: Vercel preview build succeeds with static prerendering.
- [ ] **Vercel Production Deployment**: Production environment builds and serves custom domain.
- [ ] **Actual Repository Links**: Repository link `https://github.com/manujayagunathilaka/gitora-md` verified live.
- [ ] **Production Metadata**: Open Graph and Twitter card metadata render correctly in production.
- [ ] **Deployed Download Behavior**: Deployed web app copies and downloads `README.md` without CORS or environment errors.

---

## 4. Release Operations (Pending Launch)

- [ ] **Final Diff Review**: Perform clean git diff review before committing.
- [ ] **Initial Commit & Push**: Commit local branch and push to GitHub `main` branch.
- [ ] **Branch Protection**: Enable main branch protection rules on GitHub.
- [ ] **Vercel Project Connection**: Connect GitHub repository to Vercel.
- [ ] **Live URL Documentation**: Add live Vercel deployment URL to `README.md`.
- [ ] **Real Screenshot Capture**: Add verified production screenshots to repository documentation.
- [ ] **Git Version Tagging**: Create git tag `v0.1.0`.
- [ ] **GitHub Release**: Create public GitHub Release `v0.1.0` with release notes from `CHANGELOG.md`.
