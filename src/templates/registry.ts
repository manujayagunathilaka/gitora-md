import type { ReadmeTemplate, TemplateCategory } from "@/types/template";
import { minimalTemplate } from "./minimal";
import { modernTemplate } from "./modern";
import { centeredTemplate } from "./centered";
import { professionalTemplate } from "./professional";
import { openSourceTemplate } from "./open-source";
import { portfolioTemplate } from "./portfolio";
import { compactTemplate } from "./compact";
import { technicalTemplate } from "./technical";
import { communityTemplate } from "./community";
import { creativeTemplate } from "./creative";

export const DEFAULT_TEMPLATE_ID = "minimal";

export const STABLE_TEMPLATE_CATEGORIES: { id: TemplateCategory | "all"; label: string }[] = [
  { id: "all", label: "All Templates" },
  { id: "minimal", label: "Minimal" },
  { id: "professional", label: "Professional" },
  { id: "portfolio", label: "Portfolio" },
  { id: "community", label: "Community" },
];

/**
 * Phase 4E Central Template Registry containing exactly 10 professional templates.
 */
const TEMPLATE_REGISTRY: Record<string, ReadmeTemplate> = {
  [minimalTemplate.id]: minimalTemplate,
  [modernTemplate.id]: modernTemplate,
  [centeredTemplate.id]: centeredTemplate,
  [professionalTemplate.id]: professionalTemplate,
  [openSourceTemplate.id]: openSourceTemplate,
  [portfolioTemplate.id]: portfolioTemplate,
  [compactTemplate.id]: compactTemplate,
  [technicalTemplate.id]: technicalTemplate,
  [communityTemplate.id]: communityTemplate,
  [creativeTemplate.id]: creativeTemplate,
};

export function getTemplate(id: string): ReadmeTemplate | undefined {
  return TEMPLATE_REGISTRY[id];
}

export function getAllTemplates(): ReadmeTemplate[] {
  return Object.values(TEMPLATE_REGISTRY);
}

export function getTemplatesByCategory(category: TemplateCategory | "all"): ReadmeTemplate[] {
  if (category === "all") return getAllTemplates();
  return getAllTemplates().filter((t) => t.category === category);
}
