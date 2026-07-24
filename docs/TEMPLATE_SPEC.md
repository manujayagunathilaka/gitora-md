# Gitora.md Template Specification

## 1. Purpose

Templates convert validated `ProfileData` into GitHub-compatible Markdown deterministically. Each template provides a distinct structural identity (hero, tech stack, project format, contact block).

## 2. Interface

```ts
export type TemplateCategory =
  | "minimal"
  | "professional"
  | "portfolio"
  | "community";

export interface TemplateCapabilities {
  supportedPresentations: TechnologyPresentation[];
  supportedHeaderAlignments: ("left" | "center")[];
  supportedSkillsStyles: ("text" | "code-pills" | "badges" | "icons")[];
  supportedToolsStyles: ("text" | "code-pills" | "badges" | "icons")[];
  supportedProjectStyles: ("list" | "cards")[];
  supportedContactStyles: ("list" | "inline")[];
  supportsAvatar: boolean;
}

export interface ReadmeTemplate {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  tags?: string[];
  audience?: string;
  features?: string[];
  capabilities: TemplateCapabilities;
  defaultConfig: TemplateConfig;
  sampleProfileId: string;
  generate: (profile: ProfileData, config?: TemplateConfig) => string;
}
```

## 3. Final 10 Template Capability Matrix

| Template ID | Category | Supported Presentations | Header Align | Projects Format | Default External Assets |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `minimal` | **Minimal** | `text`, `code-pills` | `left` | Simple bullets | `none` |
| `compact` | **Minimal** | `text`, `code-pills` | `left` | Single-line inline | `none` |
| `modern` | **Minimal** | `text`, `code-pills`, `shields` | `left` | Structured cards | `none` |
| `professional` | **Professional** | `text`, `code-pills`, `shields` | `left` | Formal system list | `none` |
| `technical` | **Professional** | `text`, `code-pills`, `gitora-icons`, `skill-icons`, `shields` | `left` | Detailed stack list | `gitora-icons` |
| `centered` | **Portfolio** | `text`, `code-pills`, `gitora-icons`, `skill-icons`, `shields` | `center` | Centered list | `gitora-icons` |
| `portfolio` | **Portfolio** | `text`, `code-pills`, `gitora-icons`, `skill-icons` | `left` | Showcase cards | `none` |
| `creative` | **Portfolio** | `text`, `code-pills`, `gitora-icons`, `skill-icons`, `shields` | `left` | Expressive cards | `gitora-icons` |
| `open-source` | **Community** | `text`, `code-pills`, `shields` | `left` | Repository spotlight | `none` |
| `community` | **Community** | `text`, `code-pills`, `skill-icons`, `shields` | `left`, `center` | Friendly list | `none` |

## 4. Required Behavior

Every template must:

- Use a unique kebab-case ID.
- Be deterministic and pure.
- Never mutate input objects.
- Omit empty sections cleanly.
- Validate or safely omit optional links.
- Avoid unsafe HTML or custom CSS.
- Produce consistent spacing ending with exactly one final newline (`\n`).
- Be registered in the central template registry.
- Pass pairwise output distinctness tests across all 10 templates.
