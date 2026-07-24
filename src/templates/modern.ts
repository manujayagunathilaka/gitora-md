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
import { renderTechnologyPresentation } from "@/lib/icon-providers";
import { resolveTechnologyItems } from "@/lib/technology-helpers";

export const modernTemplate: ReadmeTemplate = {
  id: "modern",
  name: "Modern",
  description: "A friendly, developer-centric layout featuring a blockquote headline, code-pill tech stack, and structured project cards.",
  category: "minimal",
  sampleProfileId: "full-stack-developer",
  defaultConfig: {
    ...DEFAULT_TEMPLATE_CONFIG,
    technologyPresentation: "code-pills",
    skillsDisplayStyle: "code-pills",
    toolsDisplayStyle: "code-pills",
    headerAlignment: "left",
  },
  capabilities: {
    supportedPresentations: ["text", "code-pills", "shields"],
    supportedHeaderAlignments: ["left"],
    supportedSkillsStyles: ["text", "code-pills", "badges"],
    supportedToolsStyles: ["text", "code-pills", "badges"],
    supportedProjectStyles: ["list", "cards"],
    supportedContactStyles: ["list"],
    supportsAvatar: true,
  },
  generate(profile: ProfileData, rawConfig?: TemplateConfig): string {
    const config = normalizeTemplateConfig(rawConfig, modernTemplate);
    const enabled = new Set(profile.preferences.enabledSections);
    const order = profile.preferences.sectionOrder;

    const sectionsMap: Record<string, () => string[]> = {
      hero: () => {
        const lines: string[] = [];
        const name = escapeMarkdownInline(profile.basics.name);
        lines.push(`# Hi there, I'm ${name} 👋`);
        if (profile.basics.headline && config.showHeadline) {
          lines.push(`> ${escapeMarkdownInline(profile.basics.headline)}`);
        }
        if (profile.basics.location && config.showLocation) {
          lines.push(`📍 Based in ${escapeMarkdownInline(profile.basics.location)}`);
        }
        return lines;
      },

      about: () => {
        if (!profile.about.bio && !profile.about.currentWork && !profile.about.currentlyLearning) return [];
        const lines: string[] = ["## ⚡ About Me", ""];
        if (profile.about.bio) {
          lines.push(profile.about.bio);
          lines.push("");
        }
        if (profile.about.currentWork) {
          lines.push(`- 🔭 Currently working on **${escapeMarkdownInline(profile.about.currentWork)}**`);
        }
        if (profile.about.currentlyLearning) {
          lines.push(`- 🌱 Currently learning **${escapeMarkdownInline(profile.about.currentlyLearning)}**`);
        }
        return lines;
      },

      skills: () => {
        if (profile.skills.length === 0) return [];
        const lines: string[] = ["## 🛠️ Languages & Frameworks", ""];
        const techItems = resolveTechnologyItems(profile.skills);
        const presentation = config.technologyPresentation || (config.skillsDisplayStyle === "badges" ? "shields" : "code-pills");
        lines.push(
          renderTechnologyPresentation(presentation, {
            items: techItems,
            alignment: "left",
          })
        );
        return lines;
      },

      tools: () => {
        if (profile.tools.length === 0) return [];
        const lines: string[] = ["## 🧰 Tools & Platforms", ""];
        const techItems = resolveTechnologyItems(profile.tools);
        const presentation = config.technologyPresentation || (config.toolsDisplayStyle === "badges" ? "shields" : "code-pills");
        lines.push(
          renderTechnologyPresentation(presentation, {
            items: techItems,
            alignment: "left",
          })
        );
        return lines;
      },

      projects: () => {
        if (profile.projects.length === 0) return [];
        const lines: string[] = ["## 🚀 Featured Projects", ""];
        for (const proj of profile.projects) {
          const projName = escapeMarkdownInline(proj.name);
          const desc = proj.description ? escapeMarkdownInline(proj.description) : "";
          lines.push(`### ${projName}`);
          if (desc) {
            lines.push(`> ${desc}`);
          }
          if (proj.technologies && proj.technologies.length > 0) {
            lines.push(`**Tech:** ${proj.technologies.map((t) => `\`${t}\``).join(" ")}`);
          }
          const links: string[] = [];
          if (proj.repositoryUrl) {
            links.push(createSafeMarkdownLink("Repository", proj.repositoryUrl));
          }
          if (proj.liveUrl) {
            links.push(createSafeMarkdownLink("Live Demo", proj.liveUrl));
          }
          if (links.length > 0) {
            lines.push(`🔗 ${links.join(" • ")}`);
          }
          lines.push("");
        }
        return lines;
      },

      contact: () => {
        const hasSocial = profile.socialLinks.length > 0;
        const hasGithub = Boolean(profile.github.username);
        if (!hasSocial && !hasGithub) return [];
        const lines: string[] = ["## 📫 Connect with Me", ""];
        if (profile.github.username) {
          lines.push(`- **GitHub**: [https://github.com/${profile.github.username}](https://github.com/${profile.github.username})`);
        }
        for (const social of profile.socialLinks) {
          if (social.platform === "email") {
            lines.push(`- **Email**: ${createSafeMailtoLink(social.value, social.value)}`);
          } else {
            const rawLabel = social.label || (social.platform.charAt(0).toUpperCase() + social.platform.slice(1));
            lines.push(`- **${rawLabel}**: ${createSafeMarkdownLink(social.value, social.value)}`);
          }
        }
        return lines;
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
