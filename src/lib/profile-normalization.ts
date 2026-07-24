import { ProfileDraft, draftProjectSchema, draftSocialLinkSchema } from "@/schemas/draft-schema";
import { profileDataSchema, type ProfileData, type ProfileDataInput } from "@/schemas/profile-schema";
import { isSafeHttpUrl, isValidEmail } from "@/lib/markdown/helpers";

export type DraftProject = ProfileDraft["projects"][number];
export type DraftSocialLink = ProfileDraft["socialLinks"][number];
export type ProjectInputItem = NonNullable<ProfileDataInput["projects"]>[number];
export type SocialInputItem = NonNullable<ProfileDataInput["socialLinks"]>[number];

/**
 * Checks if a project item is completely blank / untouched.
 */
export function isBlankProject(project: Partial<DraftProject | ProjectInputItem>): boolean {
  if (!project) return true;
  const name = (project.name || "").trim();
  const desc = (project.description || "").trim();
  const repo = (project.repositoryUrl || "").trim();
  const live = (project.liveUrl || "").trim();
  const tech = project.technologies || [];

  return !name && !desc && !repo && !live && tech.length === 0;
}

/**
 * Checks if a social link item is completely blank / untouched.
 */
export function isBlankSocialLink(link: Partial<DraftSocialLink | SocialInputItem>): boolean {
  if (!link) return true;
  const label = (link.label || "").trim();
  const value = (link.value || "").trim();

  return !label && !value;
}

/**
 * Checks if a project item is partially completed but invalid.
 */
export function isPartiallyInvalidProject(project: Partial<DraftProject | ProjectInputItem>): boolean {
  if (isBlankProject(project)) return false;

  // Has some input, so check if name is missing or URLs are invalid
  const name = (project.name || "").trim();
  if (!name) return true;

  const repo = (project.repositoryUrl || "").trim();
  if (repo && !isSafeHttpUrl(repo)) return true;

  const live = (project.liveUrl || "").trim();
  if (live && !isSafeHttpUrl(live)) return true;

  return false;
}

/**
 * Checks if a social link item is partially completed but invalid.
 */
export function isPartiallyInvalidSocialLink(link: Partial<DraftSocialLink | SocialInputItem>): boolean {
  if (isBlankSocialLink(link)) return false;

  const value = (link.value || "").trim();
  if (!value) return true;

  if (link.platform === "email") {
    if (!isValidEmail(value)) return true;
  } else {
    if (!isSafeHttpUrl(value)) return true;
  }

  return false;
}

/**
 * Prepares a clean input object for strict Zod schema export validation.
 * Completely blank optional items (projects, social links) are filtered out automatically
 * so an untouched newly added item does not block export.
 */
export function prepareExportInput(draft: ProfileDraft): ProfileDataInput {
  const cleanProjects = (draft.projects || []).filter((p) => !isBlankProject(p));
  const cleanSocialLinks = (draft.socialLinks || []).filter((s) => !isBlankSocialLink(s));

  return {
    ...draft,
    projects: cleanProjects,
    socialLinks: cleanSocialLinks,
  };
}

/**
 * Prepares a safe partial ProfileData object for live preview generation.
 * Completely blank items AND partially invalid items are omitted so valid sections
 * (hero, about, skills, tools, valid projects) continue to render cleanly in preview mode.
 */
export function preparePreviewProfile(draft: ProfileDraft): ProfileData | null {
  const preparedInput = prepareExportInput(draft);

  // If basics.name is empty, fallback to minimum required or return null
  const name = (preparedInput.basics?.name || "").trim();
  if (!name) return null;

  // Filter out any partially invalid project or social link items for preview rendering
  const safeProjects = (preparedInput.projects || []).filter((p) => {
    return draftProjectSchema.safeParse(p).success && !isPartiallyInvalidProject(p);
  });

  const safeSocialLinks = (preparedInput.socialLinks || []).filter((s) => {
    return draftSocialLinkSchema.safeParse(s).success && !isPartiallyInvalidSocialLink(s);
  });

  const safeInput: ProfileDataInput = {
    ...preparedInput,
    basics: {
      ...preparedInput.basics,
      name,
    },
    projects: safeProjects,
    socialLinks: safeSocialLinks,
  };

  const parsed = profileDataSchema.safeParse(safeInput);
  if (parsed.success) {
    return parsed.data;
  }

  // Fallback: Attempt minimal hero profile if full parse fails
  const minimalInput: ProfileDataInput = {
    basics: { name },
    about: { bio: undefined },
    skills: [],
    tools: [],
    projects: [],
    socialLinks: [],
    github: { username: undefined, showStats: true, showTopLanguages: true, showStreak: true, hidePrivateStats: false },
    preferences: preparedInput.preferences,
  };

  const minimalParsed = profileDataSchema.safeParse(minimalInput);
  return minimalParsed.success ? minimalParsed.data : null;
}
