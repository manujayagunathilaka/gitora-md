# Gitora.md Design System Specification

## 1. Overview

The **Gitora.md** design system is inspired by the **GitHub Primer** design language. It provides a clean, neutral, developer-centric interface for both light and dark modes while maintaining Gitora.md's unique product identity.

This project is an open-source tool and is not officially affiliated with GitHub, Inc. or GitHub Primer.

---

## 2. Design Principles

1. **Clarity & Readability**: Content and code previews come first. UI elements use subtle borders and neutral surfaces.
2. **Developer Familiarity**: Navigation, code panels, and tab controls evoke standard developer tools and file viewers.
3. **Semantic Roles**: Components consume role-based tokens rather than hardcoded hex values or arbitrary utility classes.
4. **Accessible Contrast**: All text and surface combinations maintain WCAG AA compliance across light and dark modes.

---

## 3. System Typography

- **UI Sans-Serif Stack**: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
  Used for headings, navigation, buttons, labels, and form controls.
- **Monospace Stack**: `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`
  Used for Markdown source view, code blocks, template tags, and technical metadata.

---

## 4. Semantic Color Token Matrix

| Token Role | Light Mode Value | Dark Mode Value | Intended Usage |
|---|---|---|---|
| `canvas-default` | `#ffffff` | `#0d1117` | Main page background |
| `canvas-subtle` | `#f6f8fa` | `#161b22` | Cards, sidebars, secondary backgrounds |
| `canvas-inset` | `#f6f8fa` | `#010409` | Code areas, textarea backgrounds |
| `fg-default` | `#1f2328` | `#e6edf3` | Primary body text and headings |
| `fg-muted` | `#656d76` | `#8d96a0` | Secondary descriptions, metadata, labels |
| `fg-subtle` | `#6e7781` | `#6e7681` | Placeholder text, disabled labels |
| `fg-on-emphasis` | `#ffffff` | `#ffffff` | Text on solid accent/primary buttons |
| `border-default` | `#d0d7de` | `#30363d` | 1px component borders, card edges, dividers |
| `border-muted` | `#hsla(210,18%,87%,1)` | `#30363d` | Subtle internal separators |
| `accent-fg` | `#0969da` | `#2f81f7` | Interactive links, active tab text |
| `accent-emphasis` | `#0969da` | `#1f6beb` | Primary action button backgrounds |
| `accent-subtle` | `#ddf4ff` | `rgba(56,139,253,0.1)` | Active tab subtle highlights, featured tags |
| `success-fg` | `#1a7f37` | `#3fb950` | Copy success checkmarks |
| `success-emphasis` | `#1f883d` | `#238636` | Success status badges |
| `attention-fg` | `#9a6700` | `#d29922` | Warning banner text |
| `attention-subtle` | `#fff8c5` | `rgba(187,128,9,0.15)` | Non-blocking preview warning banners |
| `danger-fg` | `#d1242f` | `#f85149` | Validation error text |
| `danger-emphasis` | `#cf222e` | `#da3633` | Reset confirmation buttons |
| `control-bg` | `#f6f8fa` | `#21262d` | Input, select, and tab button surfaces |
| `control-border` | `#d0d7de` | `#363b42` | Form control default borders |
| `focus-outline` | `#0969da` | `#2f81f7` | Keyboard focus ring outlines |

---

## 5. Component Usage Guidelines

- **Form Controls**: Use `bg-[var(--color-control-bg)] border-[var(--color-control-border)] text-[var(--color-fg-default)]`.
- **Primary Buttons**: Use `bg-[var(--color-accent-emphasis)] text-[var(--color-fg-on-emphasis)] hover:opacity-90`.
- **Preview Headers**: Mimic GitHub repository file header using `bg-[var(--color-canvas-subtle)] border-[var(--color-border-default)]`.
- **Code Blocks & Source View**: Use `bg-[var(--color-canvas-inset)] font-mono text-[var(--color-fg-default)]`.

---

## 6. How to Update Design Tokens

All tokens are centrally declared in `src/app/globals.css`. When adding or tweaking tokens:
1. Update both the `:root` (light) and `.dark` blocks in `src/app/globals.css`.
2. Document the change in `docs/DESIGN_SYSTEM.md`.
3. Run `pnpm test` and `pnpm test:e2e` to verify visual & contrast regressions.
