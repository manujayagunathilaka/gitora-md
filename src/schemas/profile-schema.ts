import { z } from "zod";
import {
  ALL_SECTION_IDS,
  DEFAULT_ENABLED_SECTIONS,
  DEFAULT_SECTION_ORDER,
  SOCIAL_PLATFORMS,
} from "@/types/domain-constants";
import { isSafeHttpUrl, isValidEmail } from "@/lib/markdown/helpers";

/**
 * Helper to normalize optional string fields: trims whitespace and converts empty strings to undefined.
 */
const optionalString = (maxLen: number) =>
  z
    .string()
    .optional()
    .transform((val) => {
      if (val === undefined || val === null) return undefined;
      const trimmed = val.trim();
      return trimmed === "" ? undefined : trimmed;
    })
    .refine((val) => val === undefined || val.length <= maxLen, {
      message: `Must be at most ${maxLen} characters`,
    });

/**
 * Helper to validate HTTP/HTTPS web URLs. Returns undefined if empty/unspecified, or rejects if unsafe/invalid.
 */
const optionalWebUrl = (maxLen: number = 500) =>
  z
    .string()
    .optional()
    .transform((val) => {
      if (val === undefined || val === null) return undefined;
      const trimmed = val.trim();
      return trimmed === "" ? undefined : trimmed;
    })
    .refine(
      (val) => {
        if (val === undefined) return true;
        return val.length <= maxLen && isSafeHttpUrl(val);
      },
      {
        message: "URL must use a valid http:// or https:// protocol",
      }
    );

/**
 * Helper to normalize array of string items (e.g. skills, tools):
 * Trims strings, removes empty entries, and deduplicates case-insensitively preserving first occurrence casing.
 */
const stringListSchema = z
  .array(z.string())
  .transform((items) => {
    const seen = new Set<string>();
    const result: string[] = [];
    for (const item of items) {
      const trimmed = item.trim();
      if (!trimmed) continue;
      const lower = trimmed.toLowerCase();
      if (!seen.has(lower)) {
        seen.add(lower);
        result.push(trimmed);
      }
    }
    return result;
  })
  .default([]);

/**
 * Featured Project Schema
 */
export const featuredProjectSchema = z.object({
  id: z
    .string()
    .transform((val) => val.trim())
    .pipe(z.string().min(1, "Project ID is required").max(50)),
  name: z
    .string()
    .transform((val) => val.trim())
    .pipe(z.string().min(1, "Project name is required").max(100)),
  description: optionalString(300),
  repositoryUrl: optionalWebUrl(500),
  liveUrl: optionalWebUrl(500),
  technologies: stringListSchema,
});

/**
 * Social Link Schema
 */
export const socialLinkSchema = z
  .object({
    id: z
      .string()
      .transform((val) => val.trim())
      .pipe(z.string().min(1, "Social link ID is required").max(50)),
    platform: z.enum(SOCIAL_PLATFORMS),
    label: optionalString(50),
    value: z
      .string()
      .transform((val) => val.trim())
      .pipe(z.string().min(1, "Social link value is required").max(200)),
  })
  .superRefine((data, ctx) => {
    if (data.platform === "email") {
      if (!isValidEmail(data.value)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Email platform requires a valid email address",
          path: ["value"],
        });
      }
    } else {
      if (!isSafeHttpUrl(data.value)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Social link URL must use http:// or https://",
          path: ["value"],
        });
      }
    }
  });

/**
 * GitHub Username Regex pattern
 */
const GITHUB_USERNAME_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;

/**
 * Primary Root Profile Data Schema
 */
export const profileDataSchema = z.object({
  basics: z.object({
    name: z
      .string()
      .transform((val) => val.trim())
      .pipe(z.string().min(1, "Name is required").max(100)),
    headline: optionalString(150),
    location: optionalString(100),
    avatarUrl: optionalWebUrl(500),
  }),

  about: z
    .object({
      bio: optionalString(1000),
      currentWork: optionalString(300),
      currentlyLearning: optionalString(300),
      collaborationInterests: optionalString(300),
      askMeAbout: optionalString(300),
      funFact: optionalString(300),
    })
    .default({
      bio: undefined,
      currentWork: undefined,
      currentlyLearning: undefined,
      collaborationInterests: undefined,
      askMeAbout: undefined,
      funFact: undefined,
    }),

  skills: stringListSchema,
  tools: stringListSchema,

  projects: z
    .array(featuredProjectSchema)
    .transform((projects, ctx) => {
      const idSet = new Set<string>();
      for (const p of projects) {
        if (idSet.has(p.id)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Duplicate project ID found: "${p.id}"`,
          });
          return z.NEVER;
        }
        idSet.add(p.id);
      }
      return projects;
    })
    .default([]),

  socialLinks: z
    .array(socialLinkSchema)
    .transform((links, ctx) => {
      const idSet = new Set<string>();
      const seenPlatformValues = new Set<string>();
      const result: typeof links = [];

      for (const link of links) {
        if (idSet.has(link.id)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Duplicate social link ID found: "${link.id}"`,
          });
          return z.NEVER;
        }
        idSet.add(link.id);

        const key = `${link.platform}:${link.value.toLowerCase()}`;
        if (!seenPlatformValues.has(key)) {
          seenPlatformValues.add(key);
          result.push(link);
        }
      }
      return result;
    })
    .default([]),

  github: z
    .object({
      username: z
        .string()
        .optional()
        .transform((val) => {
          if (val === undefined || val === null) return undefined;
          const trimmed = val.trim();
          return trimmed === "" ? undefined : trimmed;
        })
        .refine(
          (val) => val === undefined || GITHUB_USERNAME_REGEX.test(val),
          { message: "Invalid GitHub username format" }
        ),
      showStats: z.boolean().default(true),
      showTopLanguages: z.boolean().default(true),
      showStreak: z.boolean().default(true),
      hidePrivateStats: z.boolean().default(false),
    })
    .default({
      username: undefined,
      showStats: true,
      showTopLanguages: true,
      showStreak: true,
      hidePrivateStats: false,
    }),

  preferences: z
    .object({
      enabledSections: z
        .array(z.enum(ALL_SECTION_IDS))
        .transform((items) => {
          const unique = Array.from(new Set(items));
          return unique;
        })
        .default([...DEFAULT_ENABLED_SECTIONS]),

      sectionOrder: z
        .array(z.enum(ALL_SECTION_IDS))
        .transform((items) => {
          const unique = Array.from(new Set(items));
          // Append any missing valid sections in default order
          for (const defaultSec of DEFAULT_SECTION_ORDER) {
            if (!unique.includes(defaultSec)) {
              unique.push(defaultSec);
            }
          }
          return unique;
        })
        .default([...DEFAULT_SECTION_ORDER]),
    })
    .default({
      enabledSections: [...DEFAULT_ENABLED_SECTIONS],
      sectionOrder: [...DEFAULT_SECTION_ORDER],
    }),
});

export type ProfileDataInput = z.input<typeof profileDataSchema>;
export type ProfileData = z.output<typeof profileDataSchema>;
export type FeaturedProject = z.output<typeof featuredProjectSchema>;
export type SocialLink = z.output<typeof socialLinkSchema>;
