import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { TECHNOLOGY_CATALOG } from "./technology-catalog";

const ASSETS_V1_DIR = path.join(process.cwd(), "public/assets/icons/v1");
const MANIFEST_PATH = path.join(ASSETS_V1_DIR, "manifest.json");

describe("Gitora-Hosted SVG Asset Integrity & Security Validation", () => {
  it("contains manifest.json with valid structure", () => {
    expect(fs.existsSync(MANIFEST_PATH)).toBe(true);
    const raw = fs.readFileSync(MANIFEST_PATH, "utf-8");
    const manifest = JSON.parse(raw);
    expect(manifest.version).toBe("v1");
    expect(Array.isArray(manifest.icons)).toBe(true);
    expect(manifest.icons.length).toBeGreaterThan(0);
  });

  it("verifies every catalog item with gitoraFilename exists in manifest and filesystem", () => {
    const raw = fs.readFileSync(MANIFEST_PATH, "utf-8");
    const manifest = JSON.parse(raw);

    for (const item of TECHNOLOGY_CATALOG) {
      if (item.providerMetadata?.gitoraFilename) {
        const filename = item.providerMetadata.gitoraFilename;
        expect(manifest.icons).toContain(filename);
        const filePath = path.join(ASSETS_V1_DIR, filename);
        expect(fs.existsSync(filePath)).toBe(true);
      }
    }
  });

  it("verifies every SVG file passes strict security rules", () => {
    const files = fs.readdirSync(ASSETS_V1_DIR).filter((f) => f.endsWith(".svg"));
    expect(files.length).toBeGreaterThan(0);

    for (const file of files) {
      const filePath = path.join(ASSETS_V1_DIR, file);
      const content = fs.readFileSync(filePath, "utf-8");

      // 1. Must have valid SVG root tag
      expect(content).toMatch(/<svg[^>]*>/i);

      // 2. Must contain viewBox attribute
      expect(content).toMatch(/viewBox="[^"]+"/i);

      // 3. Reject forbidden executable elements
      expect(content).not.toMatch(/<script/i);
      expect(content).not.toMatch(/<foreignObject/i);
      expect(content).not.toMatch(/<iframe/i);

      // 4. Reject event handlers
      expect(content).not.toMatch(/\son[a-z]+=/i);

      // 5. Reject external references or embedded data URLs
      expect(content).not.toMatch(/href="http/i);
      expect(content).not.toMatch(/src="http/i);
      expect(content).not.toMatch(/data:/i);

      // 6. Reject style tags or remote css imports
      expect(content).not.toMatch(/<style/i);
      expect(content).not.toMatch(/@import/i);
    }
  });
});
