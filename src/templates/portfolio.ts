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

export const portfolioTemplate: ReadmeTemplate = {
  id: "portfolio",
  name: "Portfolio",
  description: "A projects-first showcase layout designed for web application builders and project creators.",
  category: "portfolio",
  featured: true,
  tags: ["project-first", "showcase", "portfolio"],
  sampleProfileId: "full-stack-developer",
  defaultConfig: {
    ...DEFAULT_TEMPLATE_CONFIG,
    technologyPresentation: "code-pills",
    skillsDisplayStyle: "code-pills",
    toolsDisplayStyle: "code-pills",
    headerAlignment: "left",
  },
  capabilities: {
    supportedPresentations: ["text", "code-pills", "gitora-icons", "skill-icons"],
    supportedHeaderAlignments: ["left"],
    supportedSkillsStyles: ["text", "code-pills", "badges", "icons"],
    supportedToolsStyles: ["text", "code-pills", "badges", "icons"],
    supportedProjectStyles: ["list", "cards"],
    supportedContactStyles: ["list", "inline"],
    supportsAvatar: true,
  },
  generate(profile: ProfileData, rawConfig?: TemplateConfig): string {
    const config = normalizeTemplateConfig(rawConfig, portfolioTemplate);
    const enabled = new Set(profile.preferences.enabledSections);
    const order = profile.preferences.sectionOrder;

    const sectionsMap: Record<string, () => string[]> = {
      hero: () => {
        const lines: string[] = [];
        const name = escapeMarkdownInline(profile.basics.name);
        lines.push(`# ${name} — Portfolio & Showcase`);
        if (profile.basics.headline && config.showHeadline) {
          lines.push(`**${escapeMarkdownInline(profile.basics.headline)}**`);
        }
        if (profile.basics.location && config.showLocation) {
          lines.push(`📍 ${escapeMarkdownInline(profile.basics.location)}`);
        }
        return lines;
      },

      projects: () => {
        if (profile.projects.length === 0) return [];
        const lines: string[] = ["## 💼 Featured Showcase & Applications", ""];
        for (const proj of profile.projects) {
          const projName = escapeMarkdownInline(proj.name);
          const desc = proj.description ? escapeMarkdownInline(proj.description) : "";
          lines.push(`### 🚀 ${projName}`);
          if (desc) {
            lines.push(desc);
            lines.push("");
          }
          if (proj.technologies && proj.technologies.length > 0) {
            lines.push(`**Tech Stack:** ${proj.technologies.map((t) => `\`${t}\``).join(" ")}`);
          }
          const links: string[] = [];
          if (proj.repositoryUrl) {
            links.push(createSafeMarkdownLink("Source Code", proj.repositoryUrl));
          }
          if (proj.liveUrl) {
            links.push(createSafeMarkdownLink("Live Application", proj.liveUrl));
          }
          if (links.length > 0) {
            lines.push(`🔗 ${links.join(" • ")}`);
          }
          lines.push("");
        }
        return lines;
      },

      about: () => {
        if (!profile.about.bio && !profile.about.currentWork) return [];
        const lines: string[] = ["## 👨‍💻 Background & Focus", ""];
        if (profile.about.bio) {
          lines.push(profile.about.bio);
          lines.push("");
        }
        if (profile.about.currentWork) {
          lines.push(`- **Currently Building**: ${escapeMarkdownInline(profile.about.currentWork)}`);
        }
        return lines;
      },

      skills: () => {
        if (profile.skills.length === 0) return [];
        const lines: string[] = ["## 🛠️ Languages & Frameworks", ""];
        const techItems = resolveTechnologyItems(profile.skills);
        const presentation = config.technologyPresentation || (config.skillsDisplayStyle === "icons" ? "gitora-icons" : "code-pills");
        lines.push(
          renderTechnologyPresentation(presentation, {
            items: techItems,
            alignment: "left",
            theme: config.skillIconsTheme,
            perline: config.skillIconsPerLine,
            iconSize: config.iconSize,
          })
        );
        return lines;
      },

      tools: () => {
        if (profile.tools.length === 0) return [];
        const lines: string[] = ["## 🧰 Developer Tools", ""];
        const techItems = resolveTechnologyItems(profile.tools);
        const presentation = config.technologyPresentation || (config.toolsDisplayStyle === "icons" ? "gitora-icons" : "code-pills");
        lines.push(
          renderTechnologyPresentation(presentation, {
            items: techItems,
            alignment: "left",
            theme: config.skillIconsTheme,
            perline: config.skillIconsPerLine,
            iconSize: config.iconSize,
          })
        );
        return lines;
      },

      contact: () => {
        const hasSocial = profile.socialLinks.length > 0;
        const hasGithub = Boolean(profile.github.username);
        if (!hasSocial && !hasGithub) return [];
        const lines: string[] = ["## 📫 Contact & Links", ""];
        if (profile.github.username) {
          lines.push(`- **GitHub**: [github.com/${profile.github.username}](https://github.com/${profile.github.username})`);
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
