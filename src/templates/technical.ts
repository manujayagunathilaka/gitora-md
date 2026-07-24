import { ProfileData } from "@/types/profile";
import { ReadmeTemplate } from "@/types/template";
import { TemplateConfig, DEFAULT_TEMPLATE_CONFIG } from "@/schemas/template-config-schema";
import {
  generateTerminalHero,
  generateCategorizedTechnologyGroups,
  generateDetailedProjectList,
  generateListContact,
} from "@/lib/markdown-blocks";
import { escapeHtmlText } from "@/lib/markdown/helpers";

export function generateTechnicalReadme(profile: ProfileData, config?: TemplateConfig): string {
  const cfg: TemplateConfig = { ...DEFAULT_TEMPLATE_CONFIG, ...config };
  const enabledSections = profile.preferences?.enabledSections || ["hero", "about", "skills", "tools", "projects", "contact"];
  const sectionOrder = profile.preferences?.sectionOrder || enabledSections;

  const sections: string[] = [];

  for (const sectionId of sectionOrder) {
    if (!enabledSections.includes(sectionId)) continue;

    switch (sectionId) {
      case "hero":
        sections.push(generateTerminalHero(profile));
        break;

      case "about":
        if (profile.about.bio || profile.about.currentWork || profile.about.currentlyLearning) {
          const lines: string[] = ["## System Overview", ""];
          if (profile.about.bio) lines.push(escapeHtmlText(profile.about.bio));
          if (profile.about.currentWork) lines.push(`- **Current Project**: ${escapeHtmlText(profile.about.currentWork)}`);
          if (profile.about.currentlyLearning) lines.push(`- **Learning Focus**: ${escapeHtmlText(profile.about.currentlyLearning)}`);
          if (profile.about.askMeAbout) lines.push(`- **Ask Me About**: ${escapeHtmlText(profile.about.askMeAbout)}`);
          sections.push(lines.join("\n"));
        }
        break;

      case "skills":
      case "tools": {
        const rawTech = (profile as unknown as { selectedTechIds?: string[] }).selectedTechIds;
        const techIds = Array.isArray(rawTech) && rawTech.length > 0
          ? rawTech
          : [...(profile.skills || []), ...(profile.tools || [])];

        if (techIds.length > 0) {
          const categorized = generateCategorizedTechnologyGroups(
            techIds,
            cfg.technologyPresentation || cfg.skillsDisplayStyle,
            cfg.iconSize,
            cfg.skillIconsTheme,
            cfg.skillIconsPerLine
          );
          if (categorized) {
            sections.push(`## Technical Architecture & Stack\n\n${categorized}`);
          }
        }
        break;
      }

      case "projects":
        if (profile.projects && profile.projects.length > 0) {
          const detailed = generateDetailedProjectList(profile.projects);
          if (detailed) {
            sections.push(`## Engineered Systems & Projects\n\n${detailed}`);
          }
        }
        break;

      case "contact":
        if ((profile.socialLinks && profile.socialLinks.length > 0) || profile.github.username) {
          const contact = generateListContact(profile.socialLinks, profile.github);
          if (contact) {
            sections.push(`## Endpoint Connections\n\n${contact}`);
          }
        }
        break;
    }
  }

  return sections.join("\n\n").trim() + "\n";
}

export const technicalTemplate: ReadmeTemplate = {
  id: "technical",
  name: "Technical",
  description: "Engineering-focused layout with terminal hero prompt, categorized technical stack, and detailed system architecture blocks.",
  category: "professional",
  sampleProfileId: "full-stack-developer",
  capabilities: {
    supportedPresentations: ["text", "code-pills", "gitora-icons", "skill-icons", "shields"],
    supportedHeaderAlignments: ["left"],
    supportedSkillsStyles: ["text", "code-pills", "badges", "icons"],
    supportedToolsStyles: ["text", "code-pills", "badges", "icons"],
    supportedProjectStyles: ["list", "cards"],
    supportedContactStyles: ["list"],
    supportsAvatar: false,
  },
  defaultConfig: {
    ...DEFAULT_TEMPLATE_CONFIG,
    technologyPresentation: "code-pills",
    headerAlignment: "left",
    skillsDisplayStyle: "code-pills",
    toolsDisplayStyle: "code-pills",
    technologyGrouping: "categorized",
  },
  generate: generateTechnicalReadme,
};
