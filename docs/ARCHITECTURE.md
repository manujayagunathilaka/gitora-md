# Gitora.md Architecture

## 1. System Style

Gitora.md MVP is a client-focused Next.js application deployed on Vercel.

No custom backend or database is required.

## 2. Main Data Flow

```text
User input
  -> React Hook Form
  -> Zod validation
  -> ProfileData
  -> Selected template generator
  -> Markdown string
  -> Rendered preview / source / copy / download
```

## 3. Recommended Source Structure

```text
src/
├── app/
│   ├── builder/
│   │   └── page.tsx
│   ├── templates/
│   │   └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── builder/
│   ├── preview/
│   ├── layout/
│   └── ui/
├── data/
│   ├── skills.ts
│   ├── social-platforms.ts
│   └── technologies.ts
├── lib/
│   ├── clipboard.ts
│   ├── download-markdown.ts
│   ├── local-draft.ts
│   ├── markdown/
│   └── utils.ts
├── schemas/
│   └── profile-schema.ts
├── stores/
│   └── builder-store.ts
├── templates/
│   ├── minimal.ts
│   ├── modern.ts
│   ├── centered.ts
│   └── registry.ts
└── types/
    ├── profile.ts
    └── template.ts
```

## 4. Component Responsibilities

### Builder Page

Composes the form, template selector, and preview. It should not implement Markdown generation details.

### Profile Form

Owns field rendering and validation integration.

### Skills Selector

Uses a controlled list of technology IDs.

### Template Selector

Reads template metadata from the registry.

### Markdown Preview

Receives one Markdown string and renders it.

### Markdown Source

Displays the exact exportable Markdown string.

## 5. Template Architecture

Templates are pure functions.

```ts
export interface ReadmeTemplate {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  generate: (profile: ProfileData) => string;
}
```

The registry is the only list consumed by the template selector.

## 6. Persistence

Persist a versioned object:

```ts
interface StoredDraft {
  version: number;
  profile: ProfileData;
  selectedTemplateId: string;
  updatedAt: string;
}
```

When the schema changes, migrate or discard incompatible drafts safely.

## 7. Security and Privacy

- Do not send profile data to a server in the MVP.
- Validate all links.
- Reject unsafe schemes such as `javascript:`.
- Avoid rendering raw user HTML.
- Do not log personal profile data.
- Do not store secrets.

## 8. Performance

- Keep static data local.
- Lazy-load heavy preview features if needed.
- Avoid unnecessary global state.
- Memoize only after identifying real render cost.
- Keep client component boundaries narrow.
