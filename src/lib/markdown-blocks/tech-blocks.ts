import { TechnologyItem } from "@/data/technology-catalog";
import { renderTechnologyPresentation, TechnologyPresentation } from "@/lib/icon-providers";
import { resolveTechnologyItems } from "@/lib/technology-helpers";

/**
 * Generates an HTML icon row using version-pinned SVGs or provider renderer.
 */
export function generateIconTechnologyRow(
  items: TechnologyItem[],
  alignment: "left" | "center" = "left",
  iconSize: number = 24
): string {
  return renderTechnologyPresentation("gitora-icons", {
    items,
    alignment,
    iconSize,
  });
}

/**
 * Renders technologies in categorized sections (Languages, Frontend, Backend, Databases, DevOps, Tools).
 */
export function generateCategorizedTechnologyGroups(
  techIds: string[],
  presentationStr: string = "code-pills",
  iconSize: number = 24,
  theme: "dark" | "light" = "dark",
  perline: number = 6
): string {
  if (!techIds || techIds.length === 0) return "";

  const items = resolveTechnologyItems(techIds);

  if (items.length === 0) return "";

  const categoryLabels: Record<string, string> = {
    languages: "Languages",
    frontend: "Frontend",
    backend: "Backend",
    databases: "Databases",
    cloud: "Cloud",
    devops: "DevOps",
    tools: "Tools",
    design: "Design",
  };

  const categories: Record<string, TechnologyItem[]> = {
    Languages: [],
    Frontend: [],
    Backend: [],
    Databases: [],
    Cloud: [],
    DevOps: [],
    Tools: [],
    Design: [],
  };

  for (const item of items) {
    const catName = categoryLabels[item.category] || "Tools";
    if (!categories[catName]) {
      categories[catName] = [];
    }
    categories[catName].push(item);
  }

  const lines: string[] = [];
  const presentation: TechnologyPresentation =
    presentationStr === "gitora" || presentationStr === "icons"
      ? "gitora-icons"
      : presentationStr === "badges"
      ? "shields"
      : (presentationStr as TechnologyPresentation);

  for (const [catName, catItems] of Object.entries(categories)) {
    if (!catItems || catItems.length === 0) continue;

    lines.push(`### ${catName}`);
    lines.push("");

    lines.push(
      renderTechnologyPresentation(presentation, {
        items: catItems,
        alignment: "left",
        iconSize,
        theme,
        perline,
      })
    );
    lines.push("");
  }

  return lines.join("\n").trim();
}
