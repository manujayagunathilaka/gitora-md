import { describe, it, expect } from "vitest";
import { getTemplateDetailData, getTemplateStaticParams } from "./template-detail-helpers";

describe("template-detail-helpers", () => {
  it("returns static params containing all 10 registered templates", () => {
    const params = getTemplateStaticParams();
    expect(params).toHaveLength(10);
    expect(params.map((p) => p.templateId)).toEqual([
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
    ]);
  });

  it("resolves serializable detail data for a valid template ID", () => {
    const detail = getTemplateDetailData("minimal");
    expect(detail).toBeDefined();
    expect(detail?.id).toBe("minimal");
    expect(detail?.name).toBe("Minimal");
    expect(detail?.sampleProfile.basics.name).toBe("Alex Morgan");
    expect(detail?.capabilities).toBeDefined();
    expect(detail?.defaultConfig).toBeDefined();
    // Ensure no functions exist on serializable output object
    expect(typeof (detail as unknown as Record<string, unknown>).generate).toBe("undefined");
  });

  it("returns undefined for unknown template IDs", () => {
    const detail = getTemplateDetailData("non-existent-template-id");
    expect(detail).toBeUndefined();
  });
});
