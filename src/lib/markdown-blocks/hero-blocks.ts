import { ProfileData } from "@/types/profile";
import { escapeHtmlText } from "@/lib/markdown/helpers";
import { isApprovedImageUrl } from "@/data/icon-constants";

/**
 * Generates a clean classic hero with headline and location pin.
 */
export function generateClassicHero(profile: ProfileData): string {
  const lines: string[] = [];
  const name = escapeHtmlText(profile.basics.name) || "Your Name";
  lines.push(`# ${name}`);

  const subline: string[] = [];
  if (profile.basics.headline) {
    subline.push(escapeHtmlText(profile.basics.headline));
  }
  if (profile.basics.location) {
    subline.push(`📍 ${escapeHtmlText(profile.basics.location)}`);
  }

  if (subline.length > 0) {
    lines.push("");
    lines.push(subline.join(" • "));
  }

  return lines.join("\n");
}

/**
 * Generates a centered hero block with optional avatar image.
 */
export function generateCenteredHero(profile: ProfileData): string {
  const lines: string[] = [];
  const name = escapeHtmlText(profile.basics.name) || "Your Name";

  lines.push('<div align="center">');
  lines.push("");

  if (profile.basics.avatarUrl && isApprovedImageUrl(profile.basics.avatarUrl)) {
    lines.push(`<img src="${profile.basics.avatarUrl}" alt="${name}" width="120" height="120" style="border-radius: 50%;" />`);
    lines.push("");
  }

  lines.push(`# ${name}`);

  const subline: string[] = [];
  if (profile.basics.headline) {
    subline.push(escapeHtmlText(profile.basics.headline));
  }
  if (profile.basics.location) {
    subline.push(`📍 ${escapeHtmlText(profile.basics.location)}`);
  }

  if (subline.length > 0) {
    lines.push("");
    lines.push(`<p>${subline.join(" • ")}</p>`);
  }

  lines.push("");
  lines.push("</div>");

  return lines.join("\n");
}

/**
 * Generates a terminal-inspired hero with a small code block header.
 */
export function generateTerminalHero(profile: ProfileData): string {
  const lines: string[] = [];
  const name = escapeHtmlText(profile.basics.name) || "Your Name";

  lines.push(`# ${name}`);
  lines.push("");
  lines.push("```bash");
  lines.push(`$ whoami`);
  lines.push(profile.basics.headline || "Software Engineer");
  if (profile.basics.location) {
    lines.push(`$ location`);
    lines.push(profile.basics.location);
  }
  lines.push("```");

  return lines.join("\n");
}

/**
 * Generates an expressive creative hero block with badges or subtle styling.
 */
export function generateCreativeHero(profile: ProfileData): string {
  const lines: string[] = [];
  const name = escapeHtmlText(profile.basics.name) || "Your Name";

  lines.push(`# 🚀 ${name}`);
  if (profile.basics.headline) {
    lines.push("");
    lines.push(`> **${escapeHtmlText(profile.basics.headline)}**`);
  }
  if (profile.basics.location) {
    lines.push("");
    lines.push(`📍 Based in **${escapeHtmlText(profile.basics.location)}**`);
  }

  return lines.join("\n");
}
