import { ProfileData } from "@/types/profile";
import { ReadmeTemplate } from "@/types/template";
import { TemplateConfig, DEFAULT_TEMPLATE_CONFIG } from "@/schemas/template-config-schema";
import { resolveTechnologyItems } from "@/lib/technology-helpers";
import {
  generateCenteredHero,
  generateSimpleProjectList,
  generateCenteredContact,
} from "@/lib/markdown-blocks";
import { renderTechnologyPresentation } from "@/lib/icon-providers";
import { escapeHtmlText } from "@/lib/markdown/helpers";

export function generateCenteredReadme(profile: ProfileData, config?: TemplateConfig): string {
  const cfg: TemplateConfig = { ...DEFAULT_TEMPLATE_CONFIG, ...config };
  const enabledSections = profile.preferences?.enabledSections || ["hero", "about", "skills", "tools", "projects", "contact"];
  const sectionOrder = profile.preferences?.sectionOrder || enabledSections;

  const sections: string[] = [];

  for (const sectionId of sectionOrder) {
    if (!enabledSections.includes(sectionId)) continue;

    switch (sectionId) {
      case "hero":
        sections.push(generateCenteredHero(profile));
        break;

      case "about":
        if (profile.about.bio || profile.about.currentWork || profile.about.currentlyLearning || profile.about.funFact) {
          const lines: string[] = ["## About Me", ""];
          if (profile.about.bio) lines.push(escapeHtmlText(profile.about.bio));
          if (profile.about.currentWork) lines.push(`- 🔭 I’m currently working on **${escapeHtmlText(profile.about.currentWork)}**`);
          if (profile.about.currentlyLearning) lines.push(`- 🌱 I’m currently learning **${escapeHtmlText(profile.about.currentlyLearning)}**`);
          if (profile.about.funFact) lines.push(`- ⚡ Fun fact: **${escapeHtmlText(profile.about.funFact)}**`);
          sections.push(lines.join("\n"));
        }
        break;

      case "skills":
      case "tools": {
        const rawTech = (profile as unknown as { selectedTechIds?: string[] }).selectedTechIds;
        const techIds = Array.isArray(rawTech) && rawTech.length > 0
          ? rawTech
          : [...(profile.skills || []), ...(profile.tools || [])];

        const techItems = resolveTechnologyItems(techIds);

        if (techItems.length > 0) {
          const presentation = cfg.technologyPresentation || (cfg.skillsDisplayStyle === "icons" ? "gitora" : cfg.skillsDisplayStyle === "badges" ? "shields" : "code-pills");
          const renderedTech = renderTechnologyPresentation(presentation, {
            items: techItems,
            alignment: "center",
            theme: cfg.skillIconsTheme,
            perline: cfg.skillIconsPerLine,
            iconSize: cfg.iconSize,
          });

          const lines: string[] = ['<div align="center">', "", "## Tech Stack", "", renderedTech, "", "</div>"];
          sections.push(lines.join("\n"));
        }
        break;
      }

      case "projects":
        if (profile.projects && profile.projects.length > 0) {
          const list = generateSimpleProjectList(profile.projects);
          if (list) {
            sections.push(`## Featured Projects\n\n${list}`);
          }
        }
        break;

      case "contact":
        if ((profile.socialLinks && profile.socialLinks.length > 0) || profile.github.username) {
          const contact = generateCenteredContact(profile.socialLinks, profile.github);
          if (contact) {
            sections.push(`## Connect With Me\n\n${contact}`);
          }
        }
        break;
    }
  }

  return sections.join("\n\n").trim() + "\n";
}

export const centeredTemplate: ReadmeTemplate = {
  id: "centered",
  name: "Centered",
  description: "Clean centered layout featuring focused hero header and centered technology icon row.",
  category: "portfolio",
  sampleProfileId: "full-stack-developer",
  capabilities: {
    supportedPresentations: ["text", "code-pills", "gitora-icons", "skill-icons", "shields"],
    supportedHeaderAlignments: ["center"],
    supportedSkillsStyles: ["text", "code-pills", "badges", "icons"],
    supportedToolsStyles: ["text", "code-pills", "badges", "icons"],
    supportedProjectStyles: ["list"],
    supportedContactStyles: ["inline"],
    supportsAvatar: true,
  },
  defaultConfig: {
    ...DEFAULT_TEMPLATE_CONFIG,
    technologyPresentation: "gitora-icons",
    headerAlignment: "center",
    skillsDisplayStyle: "icons",
    toolsDisplayStyle: "icons",
    contactDisplayStyle: "inline",
    externalAssets: "gitora-icons",
  },
  generate: generateCenteredReadme,
};
