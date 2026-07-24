import { describe, it, expect, afterEach } from "vitest";
import { profileDataSchema } from "@/schemas/profile-schema";
import { centeredTemplate } from "./centered";

describe("centeredTemplate", () => {
  const origEnable = process.env.NEXT_PUBLIC_ENABLE_GITORA_ICONS;
  const origBase = process.env.NEXT_PUBLIC_GITORA_ASSET_BASE_URL;

  afterEach(() => {
    process.env.NEXT_PUBLIC_ENABLE_GITORA_ICONS = origEnable;
    process.env.NEXT_PUBLIC_GITORA_ASSET_BASE_URL = origBase;
  });

  it("renders centered header layout with safe HTML escaping and Gitora icon rows when enabled", () => {
    process.env.NEXT_PUBLIC_ENABLE_GITORA_ICONS = "true";
    process.env.NEXT_PUBLIC_GITORA_ASSET_BASE_URL = "https://gitora-md.vercel.app";

    const profile = profileDataSchema.parse({
      basics: {
        name: "Chris <Center>",
        headline: "Lead Dev & Architect",
        location: "Colombo, Sri Lanka",
      },
      skills: ["typescript", "react"],
    });

    const output = centeredTemplate.generate(profile, {
      ...centeredTemplate.defaultConfig,
      technologyPresentation: "gitora-icons",
      skillsDisplayStyle: "icons",
    });

    expect(output).toContain('<div align="center">');
    expect(output).toContain('# Chris &lt;Center&gt;');
    expect(output).toContain('/assets/icons/v1/typescript.svg');
    expect(output.endsWith("\n")).toBe(true);
  });

  it("prevents arbitrary HTML/script injection inside centered header tags", () => {
    const profile = profileDataSchema.parse({
      basics: {
        name: 'User <script>alert(1)</script> "Quotes"',
      },
    });

    const output = centeredTemplate.generate(profile);
    expect(output).not.toContain("<script>");
    expect(output).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
  });
});
