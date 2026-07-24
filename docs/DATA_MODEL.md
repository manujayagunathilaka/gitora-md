# Gitora.md Data Model

## ProfileData

The exact implementation may evolve, but all templates must consume one shared validated profile model.

```ts
export interface ProfileData {
  basics: {
    name: string;
    headline?: string;
    location?: string;
    avatarUrl?: string;
  };
  about: {
    bio?: string;
    currentWork?: string;
    currentlyLearning?: string;
    collaborationInterests?: string;
    askMeAbout?: string;
    funFact?: string;
  };
  skills: string[];
  tools: string[];
  projects: FeaturedProject[];
  socialLinks: SocialLink[];
  github: {
    username?: string;
    showStats: boolean;
    showTopLanguages: boolean;
    showStreak: boolean;
    hidePrivateStats: boolean;
  };
  preferences: {
    enabledSections: ReadmeSectionId[];
    sectionOrder: ReadmeSectionId[];
  };
}
```

## FeaturedProject

```ts
export interface FeaturedProject {
  id: string;
  name: string;
  description?: string;
  repositoryUrl?: string;
  liveUrl?: string;
  technologies: string[];
}
```

## SocialLink

```ts
export type SocialPlatform =
  | "github"
  | "linkedin"
  | "x"
  | "portfolio"
  | "email"
  | "youtube"
  | "devto"
  | "medium"
  | "other";

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label?: string;
  value: string;
}
```

## README Sections

```ts
export type ReadmeSectionId =
  | "hero"
  | "about"
  | "current"
  | "skills"
  | "tools"
  | "projects"
  | "githubStats"
  | "contact";
```

## Validation Principles

- Name is required.
- Text fields must have reasonable length limits.
- URLs must use approved schemes.
- GitHub username must match GitHub username rules.
- Empty strings should normalize to `undefined`.
- Duplicate skills and tools should be removed.
- Project IDs and social link IDs must be stable.
- Section order must not contain duplicates.
- Enabled sections must be a subset of valid section IDs.

## Storage

Only store the validated and normalized model.

Do not store:

- Clipboard contents
- Temporary error messages
- Rendered preview HTML
- Secrets
- Analytics identifiers
