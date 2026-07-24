import { TechnologyItem } from "@/data/technology-catalog";
import { buildSkillIconsUrl, SKILL_ICONS_PERLINE_DEFAULT } from "@/data/icon-constants";
import { generateTechnologyCodePills } from "@/lib/technology-helpers";

const SAFE_MAX_SKILL_ICONS_URL_LENGTH = 200;

/**
 * Renders an official Skill Icons grid URL for items with verified skillIconsSlugs.
 * Chunks grid lines based on generated URL length threshold.
 * Items missing skillIconsSlug fall back to supplementary code pills.
 */
export function renderSkillIconsGrid(
  items: TechnologyItem[],
  theme: "dark" | "light" = "dark",
  perline: number = SKILL_ICONS_PERLINE_DEFAULT,
  alignment: "left" | "center" = "left"
): string {
  if (!items || items.length === 0) return "";

  const validSlugs: string[] = [];
  const fallbackItems: TechnologyItem[] = [];

  for (const item of items) {
    if (item.providerMetadata?.skillIconsSlug) {
      validSlugs.push(item.providerMetadata.skillIconsSlug);
    } else {
      fallbackItems.push(item);
    }
  }

  const gridLines: string[] = [];

  if (validSlugs.length > 0) {
    let currentChunk: string[] = [];

    for (const slug of validSlugs) {
      const testChunk = [...currentChunk, slug];
      const testUrl = buildSkillIconsUrl(testChunk, theme, perline);

      if (currentChunk.length > 0 && testUrl.length > SAFE_MAX_SKILL_ICONS_URL_LENGTH) {
        gridLines.push(buildSkillIconsUrl(currentChunk, theme, perline));
        currentChunk = [slug];
      } else {
        currentChunk = testChunk;
      }
    }

    if (currentChunk.length > 0) {
      gridLines.push(buildSkillIconsUrl(currentChunk, theme, perline));
    }
  }

  const resultBlocks: string[] = [];

  if (gridLines.length > 0) {
    const imagesMarkdown = gridLines
      .map((url) => `[![My Tech Stack](${url})](https://skillicons.dev)`)
      .join("\n\n");

    if (alignment === "center") {
      resultBlocks.push(`<p align="center">\n  ${imagesMarkdown}\n</p>`);
    } else {
      resultBlocks.push(imagesMarkdown);
    }
  }

  if (fallbackItems.length > 0) {
    resultBlocks.push(generateTechnologyCodePills(fallbackItems));
  }

  return resultBlocks.join("\n\n");
}
