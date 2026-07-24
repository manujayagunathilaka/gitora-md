export const ALL_SECTION_IDS = [
  "hero",
  "about",
  "current",
  "skills",
  "tools",
  "projects",
  "githubStats",
  "contact",
] as const;

export type ReadmeSectionId = (typeof ALL_SECTION_IDS)[number];

export const DEFAULT_ENABLED_SECTIONS: ReadmeSectionId[] = [
  "hero",
  "about",
  "current",
  "skills",
  "tools",
  "projects",
  "githubStats",
  "contact",
];

export const DEFAULT_SECTION_ORDER: ReadmeSectionId[] = [
  "hero",
  "about",
  "current",
  "skills",
  "tools",
  "projects",
  "githubStats",
  "contact",
];

export const SOCIAL_PLATFORMS = [
  "github",
  "linkedin",
  "x",
  "portfolio",
  "email",
  "youtube",
  "devto",
  "medium",
  "other",
] as const;

export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];
