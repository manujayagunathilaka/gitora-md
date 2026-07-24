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
import {
  generateTechnologyCodePills,
  generateTechnologyText,
  resolveTechnologyItems,
} from "@/lib/technology-helpers";

const COMPACT_CAPABILITIES: TemplateCapabilities = {
  supportedPresentations: ["text", "code-pills"],
  supportedHeaderAlignments: ["left"],
  supportedSkillsStyles: ["text", "code-pills"],
  supportedToolsStyles: ["text", "code-pills"],
  supportedProjectStyles: ["list"],
  supportedContactStyles: ["inline", "list"],
  supportsAvatar: false,
};

const COMPACT_DEFAULT_CONFIG: TemplateConfig = {
  ...DEFAULT_TEMPLATE_CONFIG,
  technologyPresentation: "code-pills",
  headerAlignment: "left",
  skillsDisplayStyle: "code-pills",
  toolsDisplayStyle: "code-pills",
  projectDisplayStyle: "list",
  contactDisplayStyle: "inline",
  showAvatar: false,
  showHeadline: true,
  showLocation: true,
  showSectionDividers: false,
  density: "compact",
  externalAssets: "none",
};

export const compactTemplate: ReadmeTemplate = {
  id: "compact",
  name: "Compact",
  description: "Dense, single-screen profile layout maximizing readability and information density.",
  category: "minimal",
  sampleProfileId: "student-developer",
  capabilities: COMPACT_CAPABILITIES,
  defaultConfig: COMPACT_DEFAULT_CONFIG,

  generate(profile: ProfileData, rawConfig?: TemplateConfig): string {
    const config = normalizeTemplateConfig(rawConfig, compactTemplate);
    const enabled = new Set(profile.preferences.enabledSections);
    const order = profile.preferences.sectionOrder;

    const sectionsMap: Record<string, () => string[]> = {
      hero: () => {
        const lines: string[] = [];
        const name = escapeMarkdownInline(profile.basics.name);
        const headline = profile.basics.headline && config.showHeadline ? ` — ${escapeMarkdownInline(profile.basics.headline)}` : "";
        lines.push(`# ${name}${headline}`);
        if (profile.basics.location && config.showLocation) {
          lines.push(`📍 ${escapeMarkdownInline(profile.basics.location)}`);
        }
        return lines;
      },

      about: () => {
        if (!profile.about.bio) return [];
        return [profile.about.bio];
      },

      skills: () => {
        if (profile.skills.length === 0) return [];
        const techItems = resolveTechnologyItems(profile.skills);
        const rendered =
          config.technologyPresentation === "text" || config.skillsDisplayStyle === "text"
            ? generateTechnologyText(techItems)
            : generateTechnologyCodePills(techItems);
        return [`**Stack**: ${rendered}`];
      },

      tools: () => {
        if (profile.tools.length === 0) return [];
        const techItems = resolveTechnologyItems(profile.tools);
        const rendered =
          config.technologyPresentation === "text" || config.toolsDisplayStyle === "text"
            ? generateTechnologyText(techItems)
            : generateTechnologyCodePills(techItems);
        return [`**Tools**: ${rendered}`];
      },

      projects: () => {
        if (profile.projects.length === 0) return [];
        const lines: string[] = ["### Projects", ""];
        for (const proj of profile.projects) {
          const projName = escapeMarkdownInline(proj.name);
          const desc = proj.description ? escapeMarkdownInline(proj.description) : "";
          const repo = proj.repositoryUrl ? ` ([Repo](${proj.repositoryUrl}))` : "";
          lines.push(`- **${projName}**${desc ? `: ${desc}` : ""}${repo}`);
        }
        return lines;
      },

      contact: () => {
        const hasSocial = profile.socialLinks.length > 0;
        const hasGithub = Boolean(profile.github.username);
        if (!hasSocial && !hasGithub) return [];
        const items: string[] = [];
        if (profile.github.username) {
          items.push(`[GitHub](https://github.com/${profile.github.username})`);
        }
        for (const social of profile.socialLinks) {
          if (social.platform === "email") {
            items.push(createSafeMailtoLink("Email", social.value));
          } else {
            const rawLabel = social.label || (social.platform.charAt(0).toUpperCase() + social.platform.slice(1));
            items.push(createSafeMarkdownLink(rawLabel, social.value));
          }
        }
        return [`**Connect**: ${items.join(" • ")}`];
      },

      githubStats: () => [],
    };

    const resultLines: string[] = [];
    for (const sectionId of order) {
      if (enabled.has(sectionId) && sectionsMap[sectionId]) {
        const content = sectionsMap[sectionId]();
        if (content.length > 0) {
          resultLines.push(...content);
        }
      }
    }

    return resultLines.join("\n\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
  },
};
