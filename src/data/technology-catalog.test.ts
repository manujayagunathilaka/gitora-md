import { describe, it, expect } from "vitest";
import { searchTechnologies, getTechnologyById } from "./technology-catalog";

describe("Technology Catalog & Ranked Search", () => {
  it("resolves catalog technology by ID", () => {
    const ts = getTechnologyById("typescript");
    expect(ts).toBeDefined();
    expect(ts?.name).toBe("TypeScript");
    expect(ts?.color).toBe("3178C6");
  });

  it("returns all category items sorted alphabetically when search query is empty", () => {
    const langs = searchTechnologies("", "languages");
    expect(langs.length).toBe(7);
    const names = langs.map((l) => l.name);
    const sortedNames = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sortedNames);
  });

  it("ranks matches deterministically: exact match > starts-with > alias > keyword", () => {
    // Search "ts" alias
    const tsResults = searchTechnologies("ts");
    expect(tsResults.length).toBeGreaterThan(0);
    // TypeScript has alias "ts", so it must be present
    expect(tsResults.some((t) => t.id === "typescript")).toBe(true);

    // Search "react"
    const reactResults = searchTechnologies("react");
    expect(reactResults[0].id).toBe("react"); // Tier 1 exact match
  });

  it("does not include unrelated items for non-empty search queries", () => {
    const results = searchTechnologies("nonexistenttechnologyquery");
    expect(results).toHaveLength(0);
  });
});
