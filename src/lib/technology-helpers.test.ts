import { describe, it, expect } from "vitest";
import { getTechnologyById } from "@/data/technology-catalog";
import {
  generateTechnologyText,
  generateTechnologyCodePills,
  generateTechnologyBadges,
} from "./technology-helpers";

describe("Technology Helpers", () => {
  const ts = getTechnologyById("typescript")!;
  const react = getTechnologyById("react")!;
  const sampleTechs = [ts, react];

  it("generates comma-separated text list", () => {
    expect(generateTechnologyText(sampleTechs)).toBe("TypeScript, React");
  });

  it("generates inline code pills", () => {
    expect(generateTechnologyCodePills(sampleTechs)).toBe("`TypeScript` `React`");
  });

  it("generates HTTPS Shields.io image badges with encoded parameters and alt text", () => {
    const badges = generateTechnologyBadges(sampleTechs);
    expect(badges).toContain("![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)");
    expect(badges).toContain("![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=white)");
  });

  it("handles empty technology array safely", () => {
    expect(generateTechnologyText([])).toBe("");
    expect(generateTechnologyCodePills([])).toBe("");
    expect(generateTechnologyBadges([])).toBe("");
  });
});
