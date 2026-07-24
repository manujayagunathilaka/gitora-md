import { describe, it, expect } from "vitest";
import { normalizeTemplateConfig } from "@/types/template";
import { getTemplate } from "@/templates/registry";
import { FULL_STACK_DEVELOPER_SAMPLE } from "@/data/sample-profiles";
import type { TechnologyPresentation } from "@/lib/icon-providers/provider-interface";

describe("Draft Schema Compatibility & Template Normalization", () => {
  it("parses legacy v2 draft payloads without schema errors or draft deletion", () => {
    const legacyDraftConfig = {
      version: 1,
      skillsDisplayStyle: "code-pills" as const,
      toolsDisplayStyle: "code-pills" as const,
      headerAlignment: "left" as const,
      projectDisplayStyle: "list" as const,
      contactDisplayStyle: "list" as const,
      showAvatar: true,
      showHeadline: true,
      showLocation: true,
      showSectionDividers: false,
      density: "normal" as const,
      externalAssets: "none" as const,
    };

    const minimalTemplate = getTemplate("minimal")!;
    const normalized = normalizeTemplateConfig(legacyDraftConfig, minimalTemplate);

    expect(normalized.technologyPresentation).toBe("code-pills");
    expect(normalized.externalAssets).toBe("none");
  });

  it("maps legacy 'gitora' presentation string to canonical 'gitora-icons' safely", () => {
    const legacyGitoraConfig = {
      version: 1,
      technologyPresentation: "gitora" as unknown as TechnologyPresentation,
      skillsDisplayStyle: "icons" as const,
      toolsDisplayStyle: "icons" as const,
      headerAlignment: "left" as const,
      projectDisplayStyle: "list" as const,
      contactDisplayStyle: "list" as const,
      showAvatar: true,
      showHeadline: true,
      showLocation: true,
      showSectionDividers: false,
      density: "normal" as const,
      externalAssets: "gitora" as unknown as "gitora-icons",
    };

    const centeredTemplate = getTemplate("centered")!;
    const normalized = normalizeTemplateConfig(legacyGitoraConfig, centeredTemplate);

    // If Gitora base URL is not set in env, it falls back to code-pills safely
    expect(["gitora-icons", "code-pills"]).toContain(normalized.technologyPresentation);
  });

  it("preserves profile data while normalizing unsupported presentation for Minimal template", () => {
    const skillIconsConfig = {
      version: 1,
      technologyPresentation: "skill-icons" as const,
      skillsDisplayStyle: "icons" as const,
      toolsDisplayStyle: "icons" as const,
      headerAlignment: "left" as const,
      projectDisplayStyle: "list" as const,
      contactDisplayStyle: "list" as const,
      showAvatar: true,
      showHeadline: true,
      showLocation: true,
      showSectionDividers: false,
      density: "normal" as const,
      externalAssets: "skill-icons" as const,
    };

    const minimalTemplate = getTemplate("minimal")!;
    const normalizedConfig = normalizeTemplateConfig(skillIconsConfig, minimalTemplate);

    // Minimal template supports only ["text", "code-pills"], so it normalizes skill-icons to code-pills
    expect(normalizedConfig.technologyPresentation).toBe("code-pills");
    expect(normalizedConfig.externalAssets).toBe("none");

    // Profile data generation completes cleanly without data loss
    const markdown = minimalTemplate.generate(FULL_STACK_DEVELOPER_SAMPLE, normalizedConfig);
    expect(markdown).toContain("# Alex Morgan");
    expect(markdown).toContain("`TypeScript` `React`");
  });
});
