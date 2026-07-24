# Changelog

All notable changes to **Gitora.md** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Added
- Pre-publication repository polish, CI hardening, Dependabot grouping, documentation updates, and product screenshot assets.

---

## [0.1.0]

### Added
- **10 Professional README Templates**: `minimal`, `compact`, `modern`, `professional`, `technical`, `centered`, `portfolio`, `creative`, `open-source`, and `community`.
- **4 Stable Category Taxonomy**: `Minimal`, `Professional`, `Portfolio`, and `Community`.
- **7-Step Guided Builder Pipeline**: `Template`, `Profile`, `Tech Stack`, `Projects`, `Social`, `Layout`, and `Preview & Export`.
- **Multi-Provider Technology Icon System**: 5 presentation modes (`text`, `code-pills`, `gitora-icons`, `skill-icons`, `shields`) with URL-length chunking, theme toggles, and zero-network default fallback.
- **Technology Selector**: Curated catalog of 34 technologies across 8 categories with 5-tier ranked search (`exact` → `prefix` → `alias` → `substring`), category filtering, and provider presentation controls.
- **Social Sharing Preview Metadata**: Complete Open Graph, Twitter Cards (`summary_large_image`), and canonical metadata with branded `og-image.png` preview banner.
- **GitHub-Style Preview Engine**: Live sanitized Markdown preview powered by `react-markdown`, `remark-gfm`, `rehype-raw`, and `rehype-sanitize` scoped to `.markdown-body`.
- **Full Template SSG Preview Pages**: Prerendered static pages for `/templates/[templateId]` with wide/narrow layout toggles.
- **Export Utilities**: One-click Markdown copy to clipboard and UTF-8 `README.md` file download.
- **Local Draft Storage & Migration**: Debounced `localStorage` persistence with schema migration (v1 → v2), corrupted draft recovery, and confirmation reset modal.
- **Accessible Section Reordering**: Keyboard-operable `Move Up` and `Move Down` controls with `aria-live` announcements.
- **Theme System**: Light and Dark mode theme support via `next-themes`.

### Security
- **Strict HTML Sanitization Pipeline**: Sanitized HTML preview rendering preventing XSS and script injection.
- **Local-First Architecture**: 100% client-side data handling with no user profile tracking or external server logging.
