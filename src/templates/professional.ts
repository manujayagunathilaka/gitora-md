import type { ReadmeTemplate } from "@/types/template";
import type { ProfileData } from "@/types/profile";
import type { TemplateConfig } from "@/schemas/template-config-schema";
import { DEFAULT_TEMPLATE_CONFIG } from "@/schemas/template-config-schema";
import { normalizeTemplateConfig } from "@/types/template";
import {
  generateTechnologyCodePills,
  generateTechnologyText,
  resolveTechnologyItems,
} from "@/lib/technology-helpers";

export const professionalTemplate: ReadmeTemplate = {
  id: "professional",
  name: "Professional",
  description: "A recruiter- and enterprise-friendly layout focused on clear technical summary and accomplishments.",
  category: "professional",
  featured: true,
  tags: ["recruiter-friendly", "no-emoji", "enterprise"],
  sampleProfileId: "full-stack-developer",
  defaultConfig: {
    ...DEFAULT_TEMPLATE_CONFIG,
    technologyPresentation: "text",
    skillsDisplayStyle: "text",
    toolsDisplayStyle: "text",
    headerAlignment: "left",
    externalAssets: "none",
  },
  capabilities: {
    supportedPresentations: ["text", "code-pills", "shields"],
    supportedHeaderAlignments: ["left"],
    supportedSkillsStyles: ["text", "code-pills"],
    supportedToolsStyles: ["text", "code-pills"],
    supportedProjectStyles: ["list"],
    supportedContactStyles: ["list"],
    supportsAvatar: false,
  },
  generate(profile: ProfileData, rawConfig?: TemplateConfig): string {
    const config = normalizeTemplateConfig(rawConfig, professionalTemplate);
    const lines: string[] = [];

    // Header / Hero Section
    lines.push(`# ${profile.basics.name}`);
    if (profile.basics.headline && config.showHeadline) {
      lines.push(`**${profile.basics.headline}**`);
    }
    if (profile.basics.location && config.showLocation) {
      lines.push(`*Location: ${profile.basics.location}*`);
    }
    lines.push("");

    // About / Professional Summary Section
    if (profile.about.bio) {
      lines.push("## Professional Summary");
      lines.push("");
      lines.push(profile.about.bio);
      lines.push("");
    }

    // Current Focus Section
    if (profile.about.currentWork || profile.about.currentlyLearning) {
      lines.push("## Current Focus");
      lines.push("");
      if (profile.about.currentWork) {
        lines.push(`- **Current Project:** ${profile.about.currentWork}`);
      }
      if (profile.about.currentlyLearning) {
        lines.push(`- **Learning Focus:** ${profile.about.currentlyLearning}`);
      }
      lines.push("");
    }

    // Skills & Technologies Section
    if (profile.skills.length > 0 || profile.tools.length > 0) {
      lines.push("## Core Competencies & Technical Stack");
      lines.push("");
      if (profile.skills.length > 0) {
        const techItems = resolveTechnologyItems(profile.skills);
        if (config.technologyPresentation === "code-pills" || config.skillsDisplayStyle === "code-pills") {
          lines.push(`**Languages & Frameworks:** ${generateTechnologyCodePills(techItems)}`);
        } else {
          lines.push(`**Languages & Frameworks:** ${generateTechnologyText(techItems)}`);
        }
      }
      if (profile.tools.length > 0) {
        const techItems = resolveTechnologyItems(profile.tools);
        if (config.technologyPresentation === "code-pills" || config.toolsDisplayStyle === "code-pills") {
          lines.push(`**Tools & Infrastructure:** ${generateTechnologyCodePills(techItems)}`);
        } else {
          lines.push(`**Tools & Infrastructure:** ${generateTechnologyText(techItems)}`);
        }
      }
      lines.push("");
    }

    // Featured Projects Section
    if (profile.projects.length > 0) {
      lines.push("## Selected Projects & Systems");
      lines.push("");
      for (const proj of profile.projects) {
        lines.push(`### ${proj.name}`);
        if (proj.description) {
          lines.push(proj.description);
        }
        if (proj.technologies && proj.technologies.length > 0) {
          lines.push(`**Tech Stack:** ${proj.technologies.join(", ")}`);
        }

        const links: string[] = [];
        if (proj.repositoryUrl) {
          links.push(`[Repository](${proj.repositoryUrl})`);
        }
        if (proj.liveUrl) {
          links.push(`[Live Demo](${proj.liveUrl})`);
        }
        if (links.length > 0) {
          lines.push(links.join(" • "));
        }
        lines.push("");
      }
    }

    // Contact Information Section
    if (profile.socialLinks.length > 0 || profile.github.username) {
      lines.push("## Contact & Professional Links");
      lines.push("");
      if (profile.github.username) {
        lines.push(`- **GitHub:** [github.com/${profile.github.username}](https://github.com/${profile.github.username})`);
      }
      for (const social of profile.socialLinks) {
        lines.push(`- **${social.label || social.platform}:** ${social.value}`);
      }
      lines.push("");
    }

    return lines.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
  },
};
