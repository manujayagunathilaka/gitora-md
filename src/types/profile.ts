import type { z } from "zod";
import type { profileDataSchema, featuredProjectSchema, socialLinkSchema } from "@/schemas/profile-schema";
export type { ReadmeSectionId, SocialPlatform } from "@/types/domain-constants";
export { ALL_SECTION_IDS, DEFAULT_ENABLED_SECTIONS, DEFAULT_SECTION_ORDER, SOCIAL_PLATFORMS } from "@/types/domain-constants";

export type ProfileData = z.infer<typeof profileDataSchema>;
export type ProfileDataInput = z.input<typeof profileDataSchema>;
export type FeaturedProject = z.infer<typeof featuredProjectSchema>;
export type SocialLink = z.infer<typeof socialLinkSchema>;
