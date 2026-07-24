# Gitora.md Manual QA Verification Guide

This document provides exact, step-by-step instructions for performing manual quality assurance and browser verification on **Gitora.md**.

---

## 1. Target Viewports & Responsive Testing Matrix

Test all major flows across these 6 standard viewports:

| Viewport Width | Device Type | Expected Layout Behavior |
|---|---|---|
| **320px** | Mobile Small | Single-column, select-dropdown step navigation, no horizontal overflow. |
| **375px** | Mobile Standard | Single-column, clear touch targets (min 44px), wrapped technology chips. |
| **390px** | Mobile Modern | Clean card stacking, full-width buttons. |
| **768px** | Tablet Portait | 2-column grid for template cards, horizontal step bar. |
| **1024px** | Desktop / Tablet | 3-column template grid, side-by-side builder & preview layout. |
| **1440px** | Wide Desktop | Max-width container (`max-w-6xl`), centered content, no layout stretch. |

---

## 2. Manual Verification Test Suites

### Test Suite A: Landing Page & Navigation
1. Open `http://localhost:3000/`.
2. **Skip Link**: Press `Tab` immediately on page load. Verify "Skip to main content" button appears and focuses `#main-content`.
3. **Hero Section**: Verify headline, description, "Open Builder", and "Browse Templates" buttons.
4. **Theme Toggle**: Click theme switcher (Light / Dark). Verify seamless color transition without unstyled flicker.

### Test Suite B: Templates Gallery (`/templates`)
1. Navigate to `/templates`.
2. **Category Tabs**: Click `All Templates`, `Minimal`, `Professional`, `Portfolio`, `Community`. Verify cards filter dynamically.
3. **Card Content**: Verify all 10 cards display template title, description, category badge, tag chips, and preview box.
4. **Preview Route Link**: Click "Preview" on any card. Verify navigation to `/templates/[templateId]`.
5. **Use Template Link**: Click "Use Template" on any card. Verify navigation to `/builder?template=[templateId]`.

### Test Suite C: Full Template Preview Pages (`/templates/[templateId]`)
1. Navigate to `/templates/minimal`.
2. **Rendered View**: Verify full sample profile renders in GitHub-style preview.
3. **Source Mode**: Click "Source" tab. Verify raw Markdown displays in textarea.
4. **Wide / Narrow Modes**: Toggle preview mode between "Wide" and "Narrow". Verify preview width adjusts without page overflow.
5. **Dynamic Option Previews**: Select `badges` for Skills Display Style. Verify external asset notice appears and preview updates.
6. **Invalid Route Test**: Navigate to `/templates/non-existent-template-id`. Verify custom 404 page renders cleanly.

### Test Suite D: 7-Step Builder Flow & Data Preservation (`/builder`)
1. Navigate to `/builder`.
2. **Step 1 (Template)**: Select `Technical` template. Verify selected template highlights.
3. **Step 2 (Profile)**: Enter Name (`Alex Dev`), Headline, Location, and Bio.
4. **Step 3 (Tech Stack)**:
   - Search `typescript` in Technology Selector. Click "Add TypeScript".
   - Search `react` under Frontend category. Select React.
   - Switch display style to `code-pills`. Verify preview chips update.
5. **Step 4 (Projects)**: Click "Add Project". Fill Project Name (`CLI Tool`) and Repository URL.
6. **Step 5 (Social)**: Click "Add Social Link". Select `GitHub` and enter URL.
7. **Step 6 (Layout)**: Click "Move Down" on About Me section. Verify screen reader announcement: *"Moved About Me section down"*.
8. **Step 7 (Preview & Export)**:
   - Verify live rendered Markdown in GitHub-style container.
   - Switch to "Source" tab. Verify raw Markdown matches rendered preview.
   - Click "Copy Markdown". Verify toast notification and clipboard content.
   - Click "Download README.md". Verify browser downloads a valid UTF-8 `README.md` file.

### Test Suite E: Draft Persistence, Migration & Reset
1. Enter profile data in `/builder`. Wait 1 second (debounced auto-save).
2. Reload page (`F5`). Verify all filled profile data and selected template are preserved.
3. Click "Reset Builder Draft". Verify modal appears with warning text.
4. Click "Reset Draft". Verify form fields return to empty defaults and focus returns to reset button.

---

## 3. GitHub Markdown Rendering Manual Verification Process

To guarantee 100% real GitHub rendering compatibility, test generated Markdown files directly on GitHub:

### Verification Candidates:
1. **Minimal Template**: Text-only clean profile output.
2. **Centered Template**: HTML centered header (`<h1 align="center">`) output.
3. **Technical Template**: Engineering blockquote hero and technical code pills.
4. **Creative Template**: Centered avatar spotlight and custom section headers.
5. **Badge Configuration**: Shields.io remote badge markdown.

### Verification Steps:
1. Generate Markdown output in Gitora.md for each candidate template.
2. Copy generated Markdown to a private test repository `README.md` or Gist on GitHub.
3. Verify on GitHub web view:
   - [ ] Headings render at expected font scale (`h1`, `h2`, `h3`).
   - [ ] Bullet lists render cleanly with standard margins.
   - [ ] Links are clickable and open in new tab.
   - [ ] Code pills (`\`code\``) and code blocks format correctly.
   - [ ] HTML alignment tags (`<div align="center">`, `<h1 align="center">`) render centered on GitHub.
   - [ ] Images & Shields.io badges load via HTTPS without broken icons.
   - [ ] Special Unicode characters and emojis display properly.
   - [ ] Mobile view on GitHub mobile web renders without horizontal clipping.
   - [ ] File ends with exactly one newline (`\n`).

*Note: Hosted GitHub rendering verification is marked as **[ ] Pending** until candidate files are pasted into an active GitHub repository.*
