import { z } from "zod";
import { ALL_SECTION_IDS, DEFAULT_ENABLED_SECTIONS, DEFAULT_SECTION_ORDER, ReadmeSectionId, SOCIAL_PLATFORMS, SocialPlatform } from "@/types/domain-constants";
import { templateConfigSchema, DEFAULT_TEMPLATE_CONFIG } from "@/schemas/template-config-schema";

export const DRAFT_SCHEMA_VERSION = 2;

export const draftProjectSchema = z.object({
  id: z.string(),
  name: z.string().default(""),
  description: z.string().default(""),
  repositoryUrl: z.string().default(""),
  liveUrl: z.string().default(""),
  technologies: z.array(z.string()).default([]),
});

export const draftSocialLinkSchema = z.object({
  id: z.string(),
  platform: z.enum(SOCIAL_PLATFORMS as unknown as [SocialPlatform, ...SocialPlatform[]]).default("github"),
  label: z.string().default(""),
  value: z.string().default(""),
});

export const profileDraftSchema = z.object({
  version: z.number().default(DRAFT_SCHEMA_VERSION),
  basics: z.object({
    name: z.string().default(""),
    headline: z.string().default(""),
    location: z.string().default(""),
    avatarUrl: z.string().default(""),
  }).default({ name: "", headline: "", location: "", avatarUrl: "" }),
  about: z.object({
    bio: z.string().default(""),
    currentWork: z.string().default(""),
    currentlyLearning: z.string().default(""),
    collaborationInterests: z.string().default(""),
    askMeAbout: z.string().default(""),
    funFact: z.string().default(""),
  }).default({ bio: "", currentWork: "", currentlyLearning: "", collaborationInterests: "", askMeAbout: "", funFact: "" }),
  skills: z.array(z.string()).default([]),
  tools: z.array(z.string()).default([]),
  selectedTechIds: z.array(z.string()).default([]),
  projects: z.array(draftProjectSchema).default([]),
  socialLinks: z.array(draftSocialLinkSchema).default([]),
  github: z.object({
    username: z.string().default(""),
    showStats: z.boolean().default(true),
    showTopLanguages: z.boolean().default(true),
    showStreak: z.boolean().default(true),
    hidePrivateStats: z.boolean().default(false),
  }).default({ username: "", showStats: true, showTopLanguages: true, showStreak: true, hidePrivateStats: false }),
  preferences: z.object({
    enabledSections: z.array(z.enum(ALL_SECTION_IDS as unknown as [ReadmeSectionId, ...ReadmeSectionId[]])).default([...DEFAULT_ENABLED_SECTIONS]),
    sectionOrder: z.array(z.enum(ALL_SECTION_IDS as unknown as [ReadmeSectionId, ...ReadmeSectionId[]])).default([...DEFAULT_SECTION_ORDER]),
  }).default({ enabledSections: [...DEFAULT_ENABLED_SECTIONS], sectionOrder: [...DEFAULT_SECTION_ORDER] }),
  templateConfig: templateConfigSchema.default(DEFAULT_TEMPLATE_CONFIG),
});

export type ProfileDraft = z.infer<typeof profileDraftSchema>;

export const DEFAULT_PROFILE_DRAFT: ProfileDraft = {
  version: DRAFT_SCHEMA_VERSION,
  basics: { name: "", headline: "", location: "", avatarUrl: "" },
  about: { bio: "", currentWork: "", currentlyLearning: "", collaborationInterests: "", askMeAbout: "", funFact: "" },
  skills: [],
  tools: [],
  selectedTechIds: [],
  projects: [],
  socialLinks: [],
  github: { username: "", showStats: true, showTopLanguages: true, showStreak: true, hidePrivateStats: false },
  preferences: { enabledSections: [...DEFAULT_ENABLED_SECTIONS], sectionOrder: [...DEFAULT_SECTION_ORDER] },
  templateConfig: DEFAULT_TEMPLATE_CONFIG,
};
