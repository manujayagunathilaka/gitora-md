import { ProfileData } from "@/types/profile";
import { ReadmeTemplate } from "@/types/template";
import { TemplateConfig, DEFAULT_TEMPLATE_CONFIG } from "@/schemas/template-config-schema";
import { resolveTechnologyItems } from "@/lib/technology-helpers";
import {
  generateCreativeHero,
  generateShowcaseProjects,
  generateInlineContact,
} from "@/lib/markdown-blocks";
import { renderTechnologyPresentation } from "@/lib/icon-providers";
import { escapeHtmlText } from "@/lib/markdown/helpers";

export function generateCreativeReadme(profile: ProfileData, config?: TemplateConfig): string {
  const cfg: TemplateConfig = { ...DEFAULT_TEMPLATE_CONFIG, ...config };
  const enabledSections = profile.preferences?.enabledSections || ["hero", "about", "skills", "tools", "projects", "contact"];
  const sectionOrder = profile.preferences?.sectionOrder || enabledSections;

  const sections: string[] = [];

  for (const sectionId of sectionOrder) {
    if (!enabledSections.includes(sectionId)) continue;

    switch (sectionId) {
      case "hero":
        sections.push(generateCreativeHero(profile));
        break;

      case "about":
        if (profile.about.bio || profile.about.currentWork || profile.about.currentlyLearning || profile.about.funFact) {
          const lines: string[] = ["## 🎨 Creative Spotlight", ""];
          if (profile.about.bio) lines.push(escapeHtmlText(profile.about.bio));
          if (profile.about.currentWork) lines.push(`- 🛠️ Currently building **${escapeHtmlText(profile.about.currentWork)}**`);
          if (profile.about.currentlyLearning) lines.push(`- 🧠 Exploring **${escapeHtmlText(profile.about.currentlyLearning)}**`);
          if (profile.about.funFact) {
            lines.push("");
            lines.push(`> 💡 **Fun Fact**: ${escapeHtmlText(profile.about.funFact)}`);
          }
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
            alignment: "left",
            theme: cfg.skillIconsTheme,
            perline: cfg.skillIconsPerLine,
            iconSize: cfg.iconSize,
          });

          const lines: string[] = ["## ⚡ Craft & Stack", "", renderedTech];
          sections.push(lines.join("\n"));
        }
        break;
      }

      case "projects":
        if (profile.projects && profile.projects.length > 0) {
          const showcase = generateShowcaseProjects(profile.projects);
          if (showcase) {
            sections.push(`## 💼 Featured Showcase\n\n${showcase}`);
          }
        }
        break;

      case "contact":
        if ((profile.socialLinks && profile.socialLinks.length > 0) || profile.github.username) {
          const contact = generateInlineContact(profile.socialLinks, profile.github);
          if (contact) {
            sections.push(`## 📫 Get in Touch\n\n${contact}`);
          }
        }
        break;
    }
  }

  return sections.join("\n\n").trim() + "\n";
}

export const creativeTemplate: ReadmeTemplate = {
  id: "creative",
  name: "Creative",
  description: "Expressive layout featuring a blockquote hero banner, fun-fact highlight box, and showcase project cards.",
  category: "portfolio",
  sampleProfileId: "full-stack-developer",
  capabilities: {
    supportedPresentations: ["text", "code-pills", "gitora-icons", "skill-icons", "shields"],
    supportedHeaderAlignments: ["left"],
    supportedSkillsStyles: ["text", "code-pills", "badges", "icons"],
    supportedToolsStyles: ["text", "code-pills", "badges", "icons"],
    supportedProjectStyles: ["cards"],
    supportedContactStyles: ["inline"],
    supportsAvatar: false,
  },
  defaultConfig: {
    ...DEFAULT_TEMPLATE_CONFIG,
    technologyPresentation: "code-pills",
    headerAlignment: "left",
    skillsDisplayStyle: "code-pills",
    toolsDisplayStyle: "code-pills",
    projectDisplayStyle: "cards",
    contactDisplayStyle: "inline",
  },
  generate: generateCreativeReadme,
};
