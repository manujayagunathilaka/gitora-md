import type { ReadmeTemplate } from "@/types/template";
import type { ProfileData } from "@/types/profile";
import type { TemplateConfig } from "@/schemas/template-config-schema";
import { DEFAULT_TEMPLATE_CONFIG } from "@/schemas/template-config-schema";
import { normalizeTemplateConfig } from "@/types/template";
import {
  escapeMarkdownInline,
  createSafeMarkdownLink,
  createSafeMailtoLink,
} from "@/lib/markdown/helpers";
import {
  generateTechnologyText,
  generateTechnologyCodePills,
  resolveTechnologyItems,
} from "@/lib/technology-helpers";

export const minimalTemplate: ReadmeTemplate = {
  id: "minimal",
  name: "Minimal",
  description: "A clean, readable, text-first layout with simple bullet points and zero external asset dependencies.",
  category: "minimal",
  featured: true,
  tags: ["clean", "simple", "no-emoji"],
  sampleProfileId: "full-stack-developer",
  defaultConfig: {
    ...DEFAULT_TEMPLATE_CONFIG,
    technologyPresentation: "code-pills",
    skillsDisplayStyle: "code-pills",
    toolsDisplayStyle: "code-pills",
    headerAlignment: "left",
    externalAssets: "none",
  },
  capabilities: {
    supportedPresentations: ["text", "code-pills"],
    supportedHeaderAlignments: ["left"],
    supportedSkillsStyles: ["text", "code-pills"],
    supportedToolsStyles: ["text", "code-pills"],
    supportedProjectStyles: ["list"],
    supportedContactStyles: ["list", "inline"],
    supportsAvatar: false,
  },
  generate(profile: ProfileData, rawConfig?: TemplateConfig): string {
    const config = normalizeTemplateConfig(rawConfig, minimalTemplate);
    const enabled = new Set(profile.preferences.enabledSections);
    const order = profile.preferences.sectionOrder;

    const sectionsMap: Record<string, () => string[]> = {
      hero: () => {
        const lines: string[] = [];
        const name = escapeMarkdownInline(profile.basics.name);
        lines.push(`# ${name}`);
        if (profile.basics.headline && config.showHeadline) {
          lines.push(`**${escapeMarkdownInline(profile.basics.headline)}**`);
        }
        if (profile.basics.location && config.showLocation) {
          lines.push(`Based in ${escapeMarkdownInline(profile.basics.location)}`);
        }
        return lines;
      },

      about: () => {
        if (!profile.about.bio) return [];
        return ["## About", "", profile.about.bio];
      },

      skills: () => {
        if (profile.skills.length === 0) return [];
        const lines: string[] = ["## Skills", ""];
        const techItems = resolveTechnologyItems(profile.skills);
        if (config.technologyPresentation === "text" || config.skillsDisplayStyle === "text") {
          lines.push(generateTechnologyText(techItems));
        } else {
          lines.push(generateTechnologyCodePills(techItems));
        }
        return lines;
      },

      tools: () => {
        if (profile.tools.length === 0) return [];
        const lines: string[] = ["## Tools & Technologies", ""];
        const techItems = resolveTechnologyItems(profile.tools);
        if (config.technologyPresentation === "text" || config.toolsDisplayStyle === "text") {
          lines.push(generateTechnologyText(techItems));
        } else {
          lines.push(generateTechnologyCodePills(techItems));
        }
        return lines;
      },

      projects: () => {
        if (profile.projects.length === 0) return [];
        const lines: string[] = ["## Projects", ""];
        for (const proj of profile.projects) {
          const projName = escapeMarkdownInline(proj.name);
          const desc = proj.description ? escapeMarkdownInline(proj.description) : "";
          if (proj.repositoryUrl) {
            lines.push(`- [**${projName}**](${proj.repositoryUrl})${desc ? ` — ${desc}` : ""}`);
          } else {
            lines.push(`- **${projName}**${desc ? ` — ${desc}` : ""}`);
          }
        }
        return lines;
      },

      contact: () => {
        const hasSocial = profile.socialLinks.length > 0;
        const hasGithub = Boolean(profile.github.username);
        if (!hasSocial && !hasGithub) return [];
        const items: string[] = [];
        if (profile.github.username) {
          items.push(`**GitHub**: [github.com/${profile.github.username}](https://github.com/${profile.github.username})`);
        }
        for (const social of profile.socialLinks) {
          if (social.platform === "email") {
            items.push(`**Email**: ${createSafeMailtoLink(social.value, social.value)}`);
          } else {
            const rawLabel = social.label || (social.platform.charAt(0).toUpperCase() + social.platform.slice(1));
            items.push(`**${rawLabel}**: ${createSafeMarkdownLink(social.value, social.value)}`);
          }
        }

        if (config.contactDisplayStyle === "inline") {
          return ["## Contact", "", items.join(" • ")];
        }

        return ["## Contact", "", ...items.map((i) => `- ${i}`)];
      },

      githubStats: () => [],
    };

    const resultLines: string[] = [];
    for (const sectionId of order) {
      if (enabled.has(sectionId) && sectionsMap[sectionId]) {
        const content = sectionsMap[sectionId]();
        if (content.length > 0) {
          resultLines.push(...content, "");
          if (config.showSectionDividers) {
            resultLines.push("---", "");
          }
        }
      }
    }

    return resultLines.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
  },
};
