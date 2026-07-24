import { describe, it, expect } from "vitest";
import { getAllTemplates, getTemplate, getTemplatesByCategory } from "./registry";
import { SAMPLE_PROFILES_MAP } from "@/data/sample-profiles";

describe("Template Registry & Distinctness", () => {
  it("registers exactly 10 templates for Phase 4E", () => {
    const templates = getAllTemplates();
    expect(templates).toHaveLength(10);
  });

  it("retrieves all 10 templates by ID", () => {
    const expectedIds = [
      "minimal",
      "modern",
      "centered",
      "professional",
      "open-source",
      "portfolio",
      "compact",
      "technical",
      "community",
      "creative",
    ];

    expectedIds.forEach((id) => {
      expect(getTemplate(id)).toBeDefined();
    });
  });

  it("filters templates by category", () => {
    const minimal = getTemplatesByCategory("minimal");
    expect(minimal.map((t) => t.id)).toEqual(["minimal", "modern", "compact"]);

    const professional = getTemplatesByCategory("professional");
    expect(professional.map((t) => t.id)).toEqual(["professional", "technical"]);

    const portfolio = getTemplatesByCategory("portfolio");
    expect(portfolio.map((t) => t.id)).toEqual(["centered", "portfolio", "creative"]);

    const community = getTemplatesByCategory("community");
    expect(community.map((t) => t.id)).toEqual(["open-source", "community"]);
  });

  it("guarantees pairwise output distinctness across all 10 templates for the same profile", () => {
    const fullProfile = SAMPLE_PROFILES_MAP["full-stack-developer"];
    const templates = getAllTemplates();
    const outputs = new Map<string, string>();

    templates.forEach((template) => {
      const markdown = template.generate(fullProfile);
      outputs.set(template.id, markdown);
    });

    const templateIds = Array.from(outputs.keys());
    for (let i = 0; i < templateIds.length; i++) {
      for (let j = i + 1; j < templateIds.length; j++) {
        const idA = templateIds[i];
        const idB = templateIds[j];
        const outA = outputs.get(idA)!;
        const outB = outputs.get(idB)!;

        expect(outA).not.toEqual(outB);
      }
    }
  });
});
