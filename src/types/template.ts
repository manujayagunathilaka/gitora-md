import type { ProfileData } from "@/types/profile";
import type { TemplateConfig } from "@/schemas/template-config-schema";
import type { TechnologyPresentation } from "@/lib/icon-providers/provider-interface";
import { getValidatedGitoraAssetBaseUrl } from "@/data/icon-constants";

export type TemplateCategory =
  | "minimal"
  | "professional"
  | "portfolio"
  | "community";

export interface TemplateCapabilities {
  supportedPresentations: TechnologyPresentation[];
  supportedHeaderAlignments: ("left" | "center")[];
  supportedSkillsStyles: ("text" | "code-pills" | "badges" | "icons")[];
  supportedToolsStyles: ("text" | "code-pills" | "badges" | "icons")[];
  supportedProjectStyles: ("list" | "cards")[];
  supportedContactStyles: ("list" | "inline")[];
  supportsAvatar: boolean;
}

export interface ReadmeTemplate {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  featured?: boolean;
  tags?: string[];
  audience?: string;
  features?: string[];
  sampleProfileId: string;
  capabilities: TemplateCapabilities;
  defaultConfig: TemplateConfig;
  generate: (profile: ProfileData, config?: TemplateConfig) => string;
}

/**
 * Normalizes a raw TemplateConfig against a template's explicit capabilities.
 * Unsupported option values fall back to the template's defaultConfig.
 */
export function normalizeTemplateConfig(
  config: Partial<TemplateConfig> | Record<string, unknown> | undefined,
  template: ReadmeTemplate
): TemplateConfig {
  const base: TemplateConfig = {
    ...template.defaultConfig,
    ...(config as Partial<TemplateConfig>),
  };
  const caps = template.capabilities;

  let rawPresentation: TechnologyPresentation = base.technologyPresentation || "code-pills";

  // Handle legacy "gitora" value mapping safely
  if ((rawPresentation as string) === "gitora") {
    rawPresentation = "gitora-icons";
  }

  const supportedPresentations = caps.supportedPresentations || ["text", "code-pills"];
  if (!supportedPresentations.includes(rawPresentation)) {
    rawPresentation = template.defaultConfig.technologyPresentation || "code-pills";
  }

  // If Gitora provider is selected but stable asset base URL is unavailable or disabled, disable Gitora provider
  if (rawPresentation === "gitora-icons" && !getValidatedGitoraAssetBaseUrl()) {
    rawPresentation = "code-pills";
  }

  const externalAssets =
    rawPresentation === "gitora-icons"
      ? "gitora-icons"
      : rawPresentation === "skill-icons"
      ? "skill-icons"
      : rawPresentation === "shields"
      ? "shields"
      : "none";

  const skillsDisplayStyle = caps.supportedSkillsStyles.includes(base.skillsDisplayStyle)
    ? base.skillsDisplayStyle
    : template.defaultConfig.skillsDisplayStyle;

  const toolsDisplayStyle = caps.supportedToolsStyles.includes(base.toolsDisplayStyle)
    ? base.toolsDisplayStyle
    : template.defaultConfig.toolsDisplayStyle;

  return {
    ...base,
    technologyPresentation: rawPresentation,
    skillsDisplayStyle,
    toolsDisplayStyle,
    headerAlignment: caps.supportedHeaderAlignments.includes(base.headerAlignment)
      ? base.headerAlignment
      : template.defaultConfig.headerAlignment,
    projectDisplayStyle: caps.supportedProjectStyles.includes(base.projectDisplayStyle)
      ? base.projectDisplayStyle
      : template.defaultConfig.projectDisplayStyle,
    contactDisplayStyle: caps.supportedContactStyles.includes(base.contactDisplayStyle)
      ? base.contactDisplayStyle
      : template.defaultConfig.contactDisplayStyle,
    showAvatar: caps.supportsAvatar ? base.showAvatar : false,
    externalAssets,
  };
}
