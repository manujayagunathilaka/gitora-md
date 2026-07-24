import { TechnologyItem } from "@/data/technology-catalog";
import { buildGitoraIconUrl, getValidatedGitoraAssetBaseUrl, ICON_SIZE_DEFAULT } from "@/data/icon-constants";
import { generateTechnologyCodePills } from "@/lib/technology-helpers";

/**
 * Renders Gitora-hosted SVGs for items with verified filenames.
 * Items missing gitoraFilename fall back gracefully to inline code pills.
 * If no valid production asset base URL is configured, falls back entirely to code pills.
 */
export function renderGitoraIcons(
  items: TechnologyItem[],
  alignment: "left" | "center" = "left",
  iconSize: number = ICON_SIZE_DEFAULT
): string {
  if (!items || items.length === 0) return "";

  const baseUrl = getValidatedGitoraAssetBaseUrl();
  if (!baseUrl) {
    return generateTechnologyCodePills(items);
  }

  const iconTags: string[] = [];
  const fallbackItems: TechnologyItem[] = [];

  for (const item of items) {
    const filename = item.providerMetadata?.gitoraFilename;
    if (filename) {
      const url = buildGitoraIconUrl(filename);
      if (url) {
        iconTags.push(`<img src="${url}" alt="${item.name}" width="${iconSize}" height="${iconSize}" />`);
        continue;
      }
    }
    fallbackItems.push(item);
  }

  const resultLines: string[] = [];

  if (iconTags.length > 0) {
    if (alignment === "center") {
      resultLines.push(`<p align="center">\n  ${iconTags.join("\n  ")}\n</p>`);
    } else {
      resultLines.push(`<p>\n  ${iconTags.join("\n  ")}\n</p>`);
    }
  }

  if (fallbackItems.length > 0) {
    resultLines.push(generateTechnologyCodePills(fallbackItems));
  }

  return resultLines.join("\n\n");
}
