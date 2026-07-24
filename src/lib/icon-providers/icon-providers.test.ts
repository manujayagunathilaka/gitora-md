import { describe, it, expect, afterEach } from "vitest";
import {
  getValidatedGitoraAssetBaseUrl,
  buildGitoraIconUrl,
  buildSkillIconsUrl,
  buildShieldBadgeUrl,
  isApprovedImageUrl,
} from "@/data/icon-constants";
import { renderTechnologyPresentation } from "./index";
import { TECHNOLOGY_CATALOG } from "@/data/technology-catalog";

describe("Multi-Provider Icon Adapters & Host Allowlisting", () => {
  const originalEnvUrl = process.env.NEXT_PUBLIC_GITORA_ASSET_BASE_URL;
  const originalEnvEnable = process.env.NEXT_PUBLIC_ENABLE_GITORA_ICONS;

  afterEach(() => {
    process.env.NEXT_PUBLIC_GITORA_ASSET_BASE_URL = originalEnvUrl;
    process.env.NEXT_PUBLIC_ENABLE_GITORA_ICONS = originalEnvEnable;
  });

  describe("Gitora Asset Base URL Validation", () => {
    it("accepts valid production HTTPS URLs when enabled", () => {
      process.env.NEXT_PUBLIC_ENABLE_GITORA_ICONS = "true";
      process.env.NEXT_PUBLIC_GITORA_ASSET_BASE_URL = "https://gitora-md.vercel.app";
      expect(getValidatedGitoraAssetBaseUrl()).toBe("https://gitora-md.vercel.app");
    });

    it("rejects localhost, 127.0.0.1, and http URLs", () => {
      process.env.NEXT_PUBLIC_ENABLE_GITORA_ICONS = "true";
      process.env.NEXT_PUBLIC_GITORA_ASSET_BASE_URL = "http://localhost:3000";
      expect(getValidatedGitoraAssetBaseUrl()).toBeNull();

      process.env.NEXT_PUBLIC_GITORA_ASSET_BASE_URL = "https://127.0.0.1:8080";
      expect(getValidatedGitoraAssetBaseUrl()).toBeNull();
    });

    it("builds immutable Gitora icon URL when valid base URL is configured", () => {
      process.env.NEXT_PUBLIC_ENABLE_GITORA_ICONS = "true";
      process.env.NEXT_PUBLIC_GITORA_ASSET_BASE_URL = "https://gitora-md.vercel.app";
      const url = buildGitoraIconUrl("typescript.svg");
      expect(url).toBe("https://gitora-md.vercel.app/assets/icons/v1/typescript.svg");
    });
  });

  describe("Skill Icons Grid Builder & Length Chunking", () => {
    it("generates valid skillicons.dev grid URL with theme and perline parameters", () => {
      const url = buildSkillIconsUrl(["ts", "react", "nodejs"], "dark", 6);
      expect(url).toBe("https://skillicons.dev/icons?i=ts,react,nodejs&theme=dark&perline=6");
    });

    it("chunks grid rendering when URL length threshold is exceeded", () => {
      const tsItem = TECHNOLOGY_CATALOG.find((t) => t.id === "typescript")!;
      const reactItem = TECHNOLOGY_CATALOG.find((t) => t.id === "react")!;
      const items = Array(70).fill(tsItem);

      const markdown = renderTechnologyPresentation("skill-icons", {
        items: [...items, reactItem],
        theme: "dark",
        perline: 6,
      });

      expect(markdown).toContain("https://skillicons.dev/icons");
      expect(markdown.split("https://skillicons.dev/icons").length - 1).toBeGreaterThan(1);
    });
  });

  describe("Shields.io Badge Builder", () => {
    it("generates valid Shields badge URL with logo slug and encoded name", () => {
      const url = buildShieldBadgeUrl("C++", "00599C", "cplusplus");
      expect(url).toBe("https://img.shields.io/badge/C%2B%2B-00599C?style=flat&logo=cplusplus&logoColor=white");
    });
  });

  describe("Host Allowlisting Validation", () => {
    it("approves skillicons.dev, img.shields.io, and gitora production host", () => {
      expect(isApprovedImageUrl("https://skillicons.dev/icons?i=ts")).toBe(true);
      expect(isApprovedImageUrl("https://img.shields.io/badge/React-61DAFB")).toBe(true);
      expect(isApprovedImageUrl("https://gitora-md.vercel.app/assets/icons/v1/ts.svg")).toBe(true);
    });

    it("rejects unauthorized hosts, http, or malformed URLs", () => {
      expect(isApprovedImageUrl("http://skillicons.dev/icons?i=ts")).toBe(false);
      expect(isApprovedImageUrl("https://malicious-site.com/image.png")).toBe(false);
      expect(isApprovedImageUrl("javascript:alert(1)")).toBe(false);
    });
  });

  describe("Fallback Behavior", () => {
    it("falls back to code pills for unlisted or custom technologies without provider metadata", () => {
      const customItem = {
        id: "customtool",
        name: "Custom Tool",
        category: "tools" as const,
        color: "000000",
        aliases: [],
        keywords: [],
        providerMetadata: {},
      };

      const result = renderTechnologyPresentation("gitora-icons", {
        items: [customItem],
      });

      expect(result).toBe("`Custom Tool`");
    });
  });
});
