import { SocialLink, ProfileData } from "@/types/profile";
import { escapeHtmlText } from "@/lib/markdown/helpers";

/**
 * Generates a clean bullet list of social and GitHub links.
 */
export function generateListContact(socials: SocialLink[], github?: ProfileData["github"]): string {
  const lines: string[] = [];

  if (github?.username?.trim()) {
    lines.push(`- **GitHub**: [github/${escapeHtmlText(github.username)}](https://github.com/${github.username})`);
  }

  for (const s of socials) {
    if (!s.value.trim()) continue;
    const label = escapeHtmlText(s.label || s.platform);
    const url = s.platform === "email" && !s.value.startsWith("mailto:") ? `mailto:${s.value}` : s.value;
    lines.push(`- **${label}**: [${escapeHtmlText(s.value)}](${url})`);
  }

  return lines.join("\n");
}

/**
 * Generates single-line dot-separated inline contact links.
 */
export function generateInlineContact(socials: SocialLink[], github?: ProfileData["github"]): string {
  const items: string[] = [];

  if (github?.username?.trim()) {
    items.push(`[GitHub](https://github.com/${github.username})`);
  }

  for (const s of socials) {
    if (!s.value.trim()) continue;
    const label = escapeHtmlText(s.label || s.platform);
    const url = s.platform === "email" && !s.value.startsWith("mailto:") ? `mailto:${s.value}` : s.value;
    items.push(`[${label}](${url})`);
  }

  return items.join(" • ");
}

/**
 * Generates centered contact links inside a `<p align="center">` tag.
 */
export function generateCenteredContact(socials: SocialLink[], github?: ProfileData["github"]): string {
  const inline = generateInlineContact(socials, github);
  if (!inline) return "";
  return `<p align="center">\n  ${inline}\n</p>`;
}
