import { describe, it, expect } from "vitest";
import { DEFAULT_TEMPLATE_CONFIG, templateConfigSchema } from "./template-config-schema";
import { normalizeTemplateConfig } from "@/types/template";
import { professionalTemplate } from "@/templates/professional";

describe("TemplateConfig Schema & Capabilities Normalization", () => {
  it("provides valid DEFAULT_TEMPLATE_CONFIG", () => {
    const parse = templateConfigSchema.safeParse(DEFAULT_TEMPLATE_CONFIG);
    expect(parse.success).toBe(true);
    expect(DEFAULT_TEMPLATE_CONFIG.version).toBe(1);
    expect(DEFAULT_TEMPLATE_CONFIG.technologyPresentation).toBe("code-pills");
  });

  it("normalizes unsupported options to template defaults", () => {
    const rawConfig = {
      ...DEFAULT_TEMPLATE_CONFIG,
      headerAlignment: "center" as const, // Professional template only supports "left"
      technologyPresentation: "gitora-icons" as const, // Professional only supports ["text", "code-pills", "shields"]
    };

    const normalized = normalizeTemplateConfig(rawConfig, professionalTemplate);
    expect(normalized.headerAlignment).toBe("left");
    expect(normalized.technologyPresentation).toBe("text");
  });

  it("sets externalAssets to shields when shields presentation is selected", () => {
    const rawConfig = {
      ...DEFAULT_TEMPLATE_CONFIG,
      technologyPresentation: "shields" as const,
    };

    const normalized = normalizeTemplateConfig(rawConfig, {
      ...professionalTemplate,
      capabilities: {
        ...professionalTemplate.capabilities,
        supportedPresentations: ["text", "code-pills", "shields"],
      },
    });

    expect(normalized.externalAssets).toBe("shields");
  });
});
