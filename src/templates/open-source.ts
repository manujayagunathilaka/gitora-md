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

export const openSourceTemplate: ReadmeTemplate = {
  id: "open-source",
  name: "Open Source",
  description: "A maintainer and contributor layout highlighting open-source repositories, collaboration, and tech stack.",
  category: "community",
  featured: true,
  tags: ["open-source", "maintainer", "repositories"],
  sampleProfileId: "open-source-maintainer",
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
    const config = normalizeTemplateConfig(rawConfig, openSourceTemplate);
    const enabled = new Set(profile.preferences.enabledSections);
    const order = profile.preferences.sectionOrder;

    const sectionsMap: Record<string, () => string[]> = {
      hero: () => {
        const lines: string[] = [];
        const name = escapeMarkdownInline(profile.basics.name);
        lines.push(`# 👋 Hi, I'm ${name}`);
        if (profile.basics.headline && config.showHeadline) {
          lines.push(`> ${escapeMarkdownInline(profile.basics.headline)}`);
        }
        if (profile.basics.location && config.showLocation) {
          lines.push(`📍 Based in ${escapeMarkdownInline(profile.basics.location)}`);
        }
        return lines;
      },

      about: () => {
        const hasBio = Boolean(profile.about.bio);
        const hasCollab = Boolean(profile.about.collaborationInterests);
        const hasWork = Boolean(profile.about.currentWork);
        const hasLearn = Boolean(profile.about.currentlyLearning);
        if (!hasBio && !hasCollab && !hasWork && !hasLearn) return [];

        const lines: string[] = ["## ⚡ Open Source Focus & Collaboration", ""];
        if (hasBio) {
          lines.push(profile.about.bio!);
          lines.push("");
        }
        if (hasWork) {
          lines.push(`- 🛠️ **Current Focus**: ${escapeMarkdownInline(profile.about.currentWork!)}`);
        }
        if (hasCollab) {
          lines.push(`- 🤝 **Looking to Collaborate On**: ${escapeMarkdownInline(profile.about.collaborationInterests!)}`);
        }
        if (hasLearn) {
          lines.push(`- 🧠 **Currently Learning**: ${escapeMarkdownInline(profile.about.currentlyLearning!)}`);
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
        const lines: string[] = ["## 🧰 Tools & Infrastructure", ""];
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
        const lines: string[] = ["## 📦 Repository Spotlight", ""];
        for (const proj of profile.projects) {
          const projName = escapeMarkdownInline(proj.name);
          const desc = proj.description ? escapeMarkdownInline(proj.description) : "";
          lines.push(`### ${projName}`);
          if (desc) {
            lines.push(desc);
          }
          if (proj.technologies && proj.technologies.length > 0) {
            lines.push(`**Built with**: ${proj.technologies.map((t) => `\`${t}\``).join(" ")}`);
          }
          const links: string[] = [];
          if (proj.repositoryUrl) {
            links.push(createSafeMarkdownLink("Source Code & Repository", proj.repositoryUrl));
          }
          if (proj.liveUrl) {
            links.push(createSafeMarkdownLink("Documentation / Demo", proj.liveUrl));
          }
          if (links.length > 0) {
            lines.push(links.join(" • "));
          }
          lines.push("");
        }
        return lines;
      },

      contact: () => {
        const hasSocial = profile.socialLinks.length > 0;
        const hasGithub = Boolean(profile.github.username);
        if (!hasSocial && !hasGithub) return [];
        const lines: string[] = ["## 📫 Connect & Contribute", ""];
        if (profile.github.username) {
          lines.push(`- **GitHub Profile**: [https://github.com/${profile.github.username}](https://github.com/${profile.github.username})`);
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
