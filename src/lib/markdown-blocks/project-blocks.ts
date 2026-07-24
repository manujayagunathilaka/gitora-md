import { FeaturedProject } from "@/types/profile";
import { escapeHtmlText } from "@/lib/markdown/helpers";

/**
 * Generates a clean bullet list of projects.
 */
export function generateSimpleProjectList(projects: FeaturedProject[]): string {
  if (!projects || projects.length === 0) return "";

  const lines: string[] = [];
  for (const proj of projects) {
    if (!proj.name.trim()) continue;
    const name = escapeHtmlText(proj.name);
    const desc = proj.description ? `: ${escapeHtmlText(proj.description)}` : "";
    const repo = proj.repositoryUrl ? ` ([Repository](${proj.repositoryUrl}))` : "";
    const live = proj.liveUrl ? ` ([Live Demo](${proj.liveUrl}))` : "";
    lines.push(`- **${name}**${desc}${repo}${live}`);
  }

  return lines.join("\n");
}

/**
 * Generates a detailed engineering project section with tech stack pills and links.
 */
export function generateDetailedProjectList(projects: FeaturedProject[]): string {
  if (!projects || projects.length === 0) return "";

  const lines: string[] = [];
  for (const proj of projects) {
    if (!proj.name.trim()) continue;

    lines.push(`### ${escapeHtmlText(proj.name)}`);
    if (proj.description) {
      lines.push("");
      lines.push(escapeHtmlText(proj.description));
    }

    const links: string[] = [];
    if (proj.repositoryUrl) links.push(`[GitHub Repository](${proj.repositoryUrl})`);
    if (proj.liveUrl) links.push(`[Live Demo](${proj.liveUrl})`);

    if (links.length > 0) {
      lines.push("");
      lines.push(links.join(" • "));
    }

    if (proj.technologies && proj.technologies.length > 0) {
      lines.push("");
      lines.push(`*Stack*: ${proj.technologies.map((t: string) => `\`${escapeHtmlText(t)}\``).join(" ")}`);
    }

    lines.push("");
  }

  return lines.join("\n").trim();
}

/**
 * Generates a showcase project block structure with blockquotes/cards.
 */
export function generateShowcaseProjects(projects: FeaturedProject[]): string {
  if (!projects || projects.length === 0) return "";

  const lines: string[] = [];
  for (const proj of projects) {
    if (!proj.name.trim()) continue;

    lines.push(`> ### 🛠️ ${escapeHtmlText(proj.name)}`);
    if (proj.description) {
      lines.push(`> ${escapeHtmlText(proj.description)}`);
    }

    const links: string[] = [];
    if (proj.repositoryUrl) links.push(`[Source Code](${proj.repositoryUrl})`);
    if (proj.liveUrl) links.push(`[View Live](${proj.liveUrl})`);

    if (links.length > 0) {
      lines.push(`> `);
      lines.push(`> **Links**: ${links.join(" | ")}`);
    }

    lines.push("");
  }

  return lines.join("\n").trim();
}
