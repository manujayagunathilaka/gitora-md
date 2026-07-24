import type { ReadmeTemplate, TemplateCapabilities } from "@/types/template";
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

const COMMUNITY_CAPABILITIES: TemplateCapabilities = {
  supportedPresentations: ["text", "code-pills", "skill-icons", "shields"],
  supportedHeaderAlignments: ["left", "center"],
  supportedSkillsStyles: ["code-pills", "badges", "text"],
  supportedToolsStyles: ["code-pills", "badges", "text"],
  supportedProjectStyles: ["list"],
  supportedContactStyles: ["list", "inline"],
  supportsAvatar: true,
};

const COMMUNITY_DEFAULT_CONFIG: TemplateConfig = {
  ...DEFAULT_TEMPLATE_CONFIG,
  technologyPresentation: "code-pills",
  headerAlignment: "left",
  skillsDisplayStyle: "code-pills",
  toolsDisplayStyle: "code-pills",
  projectDisplayStyle: "list",
  contactDisplayStyle: "list",
  showAvatar: true,
  showHeadline: true,
  showLocation: true,
  showSectionDividers: false,
  density: "normal",
};

export const communityTemplate: ReadmeTemplate = {
  id: "community",
  name: "Community",
  description: "Warm, collaboration-focused profile layout designed for developer advocates, mentors, and community builders.",
  category: "community",
  tags: ["community", "advocate", "mentoring", "open-source", "collaboration"],
  audience: "Developer advocates, educators, community organizers, mentors, and content creators.",
  features: ["Welcoming hero introduction", "Collaboration & learning emphasis", "Community contact details"],
  capabilities: COMMUNITY_CAPABILITIES,
  defaultConfig: COMMUNITY_DEFAULT_CONFIG,
  sampleProfileId: "student-developer",

  generate(profile: ProfileData, rawConfig?: TemplateConfig): string {
    const config = normalizeTemplateConfig(rawConfig, communityTemplate);
    const enabled = new Set(profile.preferences.enabledSections);
    const order = profile.preferences.sectionOrder;

    const sectionsMap: Record<string, () => string[]> = {
      hero: () => {
        const lines: string[] = [];
        const name = escapeMarkdownInline(profile.basics.name);
        lines.push(`# 👋 Hi, I'm ${name}`);
        if (profile.basics.headline && config.showHeadline) {
          lines.push(`**${escapeMarkdownInline(profile.basics.headline)}**`);
        }
        if (profile.basics.location && config.showLocation) {
          lines.push(`📍 Based in ${escapeMarkdownInline(profile.basics.location)}`);
        }
        return lines;
      },

      about: () => {
        if (!profile.about.bio) return [];
        return [profile.about.bio];
      },

      current: () => {
        const hasCollab = Boolean(profile.about.collaborationInterests);
        const hasLearn = Boolean(profile.about.currentlyLearning);
        const hasAsk = Boolean(profile.about.askMeAbout);
        if (!hasCollab && !hasLearn && !hasAsk) return [];
        const lines: string[] = ["### 🤝 Community & Collaboration", ""];
        if (hasCollab) {
          lines.push(`- **Looking to collaborate on**: ${escapeMarkdownInline(profile.about.collaborationInterests!)}`);
        }
        if (hasLearn) {
          lines.push(`- **Currently learning**: ${escapeMarkdownInline(profile.about.currentlyLearning!)}`);
        }
        if (hasAsk) {
          lines.push(`- **Ask me about**: ${escapeMarkdownInline(profile.about.askMeAbout!)}`);
        }
        return lines;
      },

      skills: () => {
        if (profile.skills.length === 0) return [];
        const lines: string[] = ["### 🛠️ Languages & Technologies", ""];
        const techItems = resolveTechnologyItems(profile.skills);
        const presentation = config.technologyPresentation || (config.skillsDisplayStyle === "badges" ? "shields" : "code-pills");
        lines.push(
          renderTechnologyPresentation(presentation, {
            items: techItems,
            alignment: config.headerAlignment,
            theme: config.skillIconsTheme,
            perline: config.skillIconsPerLine,
          })
        );
        return lines;
      },

      tools: () => {
        if (profile.tools.length === 0) return [];
        const lines: string[] = ["### 🧰 Tools & Platforms", ""];
        const techItems = resolveTechnologyItems(profile.tools);
        const presentation = config.technologyPresentation || (config.toolsDisplayStyle === "badges" ? "shields" : "code-pills");
        lines.push(
          renderTechnologyPresentation(presentation, {
            items: techItems,
            alignment: config.headerAlignment,
            theme: config.skillIconsTheme,
            perline: config.skillIconsPerLine,
          })
        );
        return lines;
      },

      projects: () => {
        if (profile.projects.length === 0) return [];
        const lines: string[] = ["### 🚀 Featured Work & Projects", ""];
        for (const proj of profile.projects) {
          const projName = escapeMarkdownInline(proj.name);
          const desc = proj.description ? escapeMarkdownInline(proj.description) : "";
          if (proj.repositoryUrl) {
            lines.push(`- ${createSafeMarkdownLink(`**${projName}**`, proj.repositoryUrl)}${desc ? ` — ${desc}` : ""}`);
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
        const lines: string[] = ["### 📫 How to Reach Me", ""];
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
