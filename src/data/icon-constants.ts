import { getEnv } from "@/config/env";

export const GITORA_ASSET_VERSION = "v1";
export const GITORA_ASSET_PATH_PREFIX = `assets/icons/${GITORA_ASSET_VERSION}/`;

export const SKILL_ICONS_HOST = "skillicons.dev";
export const SHIELDS_HOST = "img.shields.io";
export const SIMPLE_ICONS_HOST = "cdn.jsdelivr.net";
export const GITHUB_AVATAR_HOST = "avatars.githubusercontent.com";

export const BASE_ALLOWED_IMAGE_HOSTS = [
  "gitora-md.vercel.app",
  SKILL_ICONS_HOST,
  SHIELDS_HOST,
  SIMPLE_ICONS_HOST,
  GITHUB_AVATAR_HOST,
];

export const ICON_SIZE_MIN = 16;
export const ICON_SIZE_MAX = 48;
export const ICON_SIZE_DEFAULT = 24;

export const SKILL_ICONS_PERLINE_MIN = 1;
export const SKILL_ICONS_PERLINE_MAX = 15;
export const SKILL_ICONS_PERLINE_DEFAULT = 6;

export const SUPPORTED_ICON_ALIGNMENTS = ["left", "center"] as const;
export type IconAlignment = (typeof SUPPORTED_ICON_ALIGNMENTS)[number];

/**
 * Validates and retrieves the configured stable Gitora HTTPS asset base URL from the env module.
 * Returns null if disabled or unconfigured.
 */
export function getValidatedGitoraAssetBaseUrl(): string | null {
  const envConfig = getEnv();
  if (!envConfig.isGitoraIconsAvailable) return null;
  return envConfig.NEXT_PUBLIC_GITORA_ASSET_BASE_URL;
}

/**
 * Builds a versioned immutable Gitora SVG icon URL.
 * Returns null if Gitora icons are disabled or unavailable.
 */
export function buildGitoraIconUrl(filename: string): string | null {
  const baseUrl = getValidatedGitoraAssetBaseUrl();
  if (!baseUrl) return null;
  const safeFilename = filename.toLowerCase().replace(/[^a-z0-9._-]/g, "");
  if (!safeFilename.endsWith(".svg")) return null;
  return `${baseUrl}/${GITORA_ASSET_PATH_PREFIX}${safeFilename}`;
}

/**
 * Builds an official Skill Icons grid URL.
 */
export function buildSkillIconsUrl(
  slugs: string[],
  theme: "dark" | "light" = "dark",
  perline: number = SKILL_ICONS_PERLINE_DEFAULT
): string {
  const safeSlugs = slugs
    .map((s) => s.toLowerCase().replace(/[^a-z0-9]/g, ""))
    .filter(Boolean);
  const safeTheme = theme === "light" ? "light" : "dark";
  const safePerline = Math.min(
    SKILL_ICONS_PERLINE_MAX,
    Math.max(SKILL_ICONS_PERLINE_MIN, Math.floor(perline))
  );

  return `https://${SKILL_ICONS_HOST}/icons?i=${safeSlugs.join(",")}&theme=${safeTheme}&perline=${safePerline}`;
}

/**
 * Builds a Shields.io badge image URL.
 */
export function buildShieldBadgeUrl(
  name: string,
  color: string = "000000",
  logoSlug?: string
): string {
  const safeName = encodeURIComponent(name);
  const safeColor = encodeURIComponent(color || "000000");
  const logoParam = logoSlug ? `&logo=${encodeURIComponent(logoSlug.toLowerCase())}&logoColor=white` : "";
  return `https://${SHIELDS_HOST}/badge/${safeName}-${safeColor}?style=flat${logoParam}`;
}

/**
 * Validates whether an image URL points to an approved HTTPS host.
 */
export function isApprovedImageUrl(url: string): boolean {
  if (!url || typeof url !== "string") return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;

    const allowed = [...BASE_ALLOWED_IMAGE_HOSTS];
    const gitoraBase = getValidatedGitoraAssetBaseUrl();
    if (gitoraBase) {
      allowed.push(new URL(gitoraBase).hostname);
    }

    return allowed.includes(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}
