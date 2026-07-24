import { generateTechnologyText, generateTechnologyCodePills } from "@/lib/technology-helpers";
import { renderGitoraIcons } from "./gitora-provider";
import { renderSkillIconsGrid } from "./skill-icons-provider";
import { renderShieldsBadges } from "./shields-provider";
import { TechnologyPresentation, ProviderRenderOptions } from "./provider-interface";

export * from "./provider-interface";
export * from "./gitora-provider";
export * from "./skill-icons-provider";
export * from "./shields-provider";

/**
 * Centralized master renderer for technology presentations across all providers.
 */
export function renderTechnologyPresentation(
  presentation: TechnologyPresentation = "code-pills",
  options: ProviderRenderOptions
): string {
  const { items, theme = "dark", perline = 6, iconSize = 24, alignment = "left" } = options;

  if (!items || items.length === 0) return "";

  switch (presentation) {
    case "text":
      return generateTechnologyText(items);

    case "gitora-icons":
      return renderGitoraIcons(items, alignment, iconSize);

    case "skill-icons":
      return renderSkillIconsGrid(items, theme, perline, alignment);

    case "shields":
      return renderShieldsBadges(items, alignment);

    case "code-pills":
    default:
      return generateTechnologyCodePills(items);
  }
}
