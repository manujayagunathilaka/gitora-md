import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { TECHNOLOGY_CATALOG } from "./technology-catalog";

const ASSETS_V1_DIR = path.join(process.cwd(), "public/assets/icons/v1");
const MANIFEST_PATH = path.join(ASSETS_V1_DIR, "manifest.json");

describe("Local Asset Health Check & Manifest Integrity", () => {
  it("verifies manifest.json exists and contains a valid array of icons", () => {
    expect(fs.existsSync(MANIFEST_PATH)).toBe(true);
    const raw = fs.readFileSync(MANIFEST_PATH, "utf-8");
    const manifest = JSON.parse(raw);
    expect(manifest.version).toBe("v1");
    expect(Array.isArray(manifest.icons)).toBe(true);
  });

  it("verifies every catalog item with gitoraFilename is registered in manifest.json", () => {
    const raw = fs.readFileSync(MANIFEST_PATH, "utf-8");
    const manifest = JSON.parse(raw);

    for (const item of TECHNOLOGY_CATALOG) {
      if (item.providerMetadata?.gitoraFilename) {
        expect(manifest.icons).toContain(item.providerMetadata.gitoraFilename);
      }
    }
  });

  it("verifies every file in manifest.json actually exists on disk", () => {
    const raw = fs.readFileSync(MANIFEST_PATH, "utf-8");
    const manifest = JSON.parse(raw);

    for (const filename of manifest.icons) {
      const filePath = path.join(ASSETS_V1_DIR, filename);
      expect(fs.existsSync(filePath)).toBe(true);
    }
  });

  it("verifies no duplicate filenames exist in manifest.json", () => {
    const raw = fs.readFileSync(MANIFEST_PATH, "utf-8");
    const manifest = JSON.parse(raw);
    const set = new Set(manifest.icons);
    expect(set.size).toEqual(manifest.icons.length);
  });
});
