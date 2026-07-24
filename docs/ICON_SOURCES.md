# Icon Sources & Asset Maintenance Policy

This document outlines the asset structure, environment requirements, Vercel deployment behavior, maintenance requirements, and external provider policies for technology icons in Gitora.md.

## 1. Asset Storage & Versioning Architecture

Gitora-hosted vector icon assets are stored under immutable versioned directories:

`public/assets/icons/v1/`

Each version directory contains:
- Curated, script-free SVG files (`<filename>.svg`).
- Machine-readable manifest `manifest.json`.

## 2. Automated Security & Asset Integrity Validation

Gitora-hosted SVG assets undergo automated verification during quality gates (`pnpm test` via `src/data/gitora-svg-assets.test.ts` and `src/data/asset-health.test.ts`):
- Root element must be a clean `<svg>` element with `viewBox`.
- No `<script>`, `<iframe>`, or `<foreignObject>` tags.
- No `on*` inline event handlers.
- No external `<use href="...">` or `<link rel="stylesheet">` references.
- No embedded `data:` URLs.
- Filenames must match `manifest.json` entries and catalog metadata `gitoraFilename`.
- Verified local manifest integrity without network requests during testing.

## 3. Environment Configuration & Base URL Rules

The environment module `src/config/env.ts` parses and validates public variables:

- `APP_URL`: Server-only base URL (e.g. `http://localhost:3000`).
- `NEXT_PUBLIC_GITORA_ASSET_BASE_URL`: Permanent HTTPS production asset host (e.g. `https://gitora-md.vercel.app`). Rejects `localhost`, `http:`, and temporary Vercel preview hostnames (`*-git-*.vercel.app`).
- `NEXT_PUBLIC_ENABLE_GITORA_ICONS`: Feature flag (defaults to `false`).

### Provider Availability Contract
Gitora-hosted SVG icons are activated **only** when:
1. `NEXT_PUBLIC_ENABLE_GITORA_ICONS` is set to `"true"`.
2. A valid, stable HTTPS asset base URL is configured.
3. The URL host is NOT `localhost`, `127.0.0.1`, or an ephemeral preview URL.

When unconfigured or invalid, Gitora Icons are disabled and fall back to `"code-pills"`. Other remote providers (`skill-icons`, `shields`) remain available when selected.

## 4. Vercel Environment Behavior

| Environment | Recommended Setting | Behavior |
| :--- | :--- | :--- |
| **Development** (`.env.local`) | `NEXT_PUBLIC_ENABLE_GITORA_ICONS=false` | Localhost rejected safely. Builder shows developer notice box; defaults to network-free code-pills. |
| **Preview Deployments** | `NEXT_PUBLIC_ENABLE_GITORA_ICONS=false` | Prevents ephemeral Vercel preview URLs (`gitora-md-git-pr12-org.vercel.app`) from being exported into user README files. |
| **Production Deployment** | `NEXT_PUBLIC_GITORA_ASSET_BASE_URL=https://gitora-md.vercel.app`<br/>`NEXT_PUBLIC_ENABLE_GITORA_ICONS=true` | Uses stable HTTPS production origin for immutable README icon links. |

## 5. Canonical Presentation Enums

The application uses one canonical enum everywhere:
- `text`: Comma-separated plain text.
- `code-pills`: Inline backtick elements (`\`TypeScript\``). Default network-free mode.
- `gitora-icons`: Versioned vector SVGs hosted by Gitora.
- `skill-icons`: Official composite SVG grid via `skillicons.dev`.
- `shields`: Flat image badges via `img.shields.io`.

## 6. Remote Icon Providers & Opt-In Policy

| Provider | Host | Format | Privacy Policy |
| :--- | :--- | :--- | :--- |
| **No External Assets** (`none`) | None | Text / Code Pills (`\`React\``) | **100% Network-Free** |
| **Gitora SVGs** (`gitora-icons`) | `gitora-md.vercel.app` | Versioned SVG images | HTTPS production host |
| **Skill Icons Grid** (`skill-icons`) | `skillicons.dev` | Composite SVG grid | Third-party service |
| **Shields.io Badges** (`shields`) | `img.shields.io` | SVG badge images | Third-party service |

All remote image providers default to **disabled** (`technologyPresentation: "code-pills"`, `externalAssets: "none"`). Remote assets require explicit user opt-in in the builder UI.
