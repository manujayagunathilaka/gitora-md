import { TechnologyItem, TECHNOLOGY_CATALOG } from "@/data/technology-catalog";

/**
 * Resolves a list of technology names or IDs into catalog TechnologyItems.
 * Fallback handles custom or unlisted items gracefully.
 */
export function resolveTechnologyItems(namesOrIds: string[]): TechnologyItem[] {
  if (!namesOrIds || namesOrIds.length === 0) return [];
  return namesOrIds.map((itemStr) => {
    const found = TECHNOLOGY_CATALOG.find(
      (cat) =>
        cat.id.toLowerCase() === itemStr.toLowerCase() ||
        cat.name.toLowerCase() === itemStr.toLowerCase()
    );
    if (found) return found;

    return {
      id: itemStr.toLowerCase().replace(/[^a-z0-9]/g, ""),
      name: itemStr,
      category: "tools" as const,
      color: "000000",
      aliases: [],
      keywords: [],
      providerMetadata: {},
    };
  });
}

/**
 * Generates comma-separated plain text list for technologies.
 */
export function generateTechnologyText(items: TechnologyItem[]): string {
  if (!items || items.length === 0) return "";
  return items.map((t) => t.name).join(", ");
}

/**
 * Generates inline code pills for technologies (e.g. `TypeScript` `React`).
 */
export function generateTechnologyCodePills(items: TechnologyItem[]): string {
  if (!items || items.length === 0) return "";
  return items.map((t) => `\`${t.name}\``).join(" ");
}

/**
 * Generates Shields.io image badges with HTTPS URLs, logo slugs, and white logo colors.
 */
export function generateTechnologyBadges(items: TechnologyItem[]): string {
  if (!items || items.length === 0) return "";

  return items
    .map((t) => {
      const safeName = encodeURIComponent(t.name);
      const safeColor = encodeURIComponent(t.color || "000000");
      const safeSlug = t.providerMetadata?.shieldsSlug ? encodeURIComponent(t.providerMetadata.shieldsSlug) : "";
      const logoParam = safeSlug ? `&logo=${safeSlug}&logoColor=white` : "";
      const badgeUrl = `https://img.shields.io/badge/${safeName}-${safeColor}?style=flat${logoParam}`;
      return `![${t.name}](${badgeUrl})`;
    })
    .join(" ");
}
