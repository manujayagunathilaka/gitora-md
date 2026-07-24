import { TechnologyItem } from "@/data/technology-catalog";
import { buildShieldBadgeUrl } from "@/data/icon-constants";
import { generateTechnologyCodePills } from "@/lib/technology-helpers";

/**
 * Renders Shields.io badges for technology items.
 * Uses verified shieldsSlug from catalog metadata.
 * Items missing shieldsSlug fall back safely to code pills.
 */
export function renderShieldsBadges(
  items: TechnologyItem[],
  alignment: "left" | "center" = "left"
): string {
  if (!items || items.length === 0) return "";

  const badgeTags: string[] = [];
  const fallbackItems: TechnologyItem[] = [];

  for (const item of items) {
    const slug = item.providerMetadata?.shieldsSlug;
    if (slug) {
      const badgeUrl = buildShieldBadgeUrl(item.name, item.color, slug);
      badgeTags.push(`![${item.name}](${badgeUrl})`);
    } else {
      fallbackItems.push(item);
    }
  }

  const resultBlocks: string[] = [];

  if (badgeTags.length > 0) {
    const inlineBadges = badgeTags.join(" ");
    if (alignment === "center") {
      resultBlocks.push(`<p align="center">\n  ${inlineBadges}\n</p>`);
    } else {
      resultBlocks.push(inlineBadges);
    }
  }

  if (fallbackItems.length > 0) {
    resultBlocks.push(generateTechnologyCodePills(fallbackItems));
  }

  return resultBlocks.join("\n\n");
}
