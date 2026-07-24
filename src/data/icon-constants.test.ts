import { describe, it, expect } from "vitest";
import {
  buildSkillIconsUrl,
  buildShieldBadgeUrl,
  isApprovedImageUrl,
  SKILL_ICONS_HOST,
  SHIELDS_HOST,
  SIMPLE_ICONS_HOST,
} from "@/data/icon-constants";

describe("Icon Constants & URL Validation", () => {
  it("builds official Skill Icons grid URL", () => {
    const url = buildSkillIconsUrl(["ts", "react"], "dark", 6);
    expect(url).toBe(`https://${SKILL_ICONS_HOST}/icons?i=ts,react&theme=dark&perline=6`);
  });

  it("builds Shields badge URL", () => {
    const url = buildShieldBadgeUrl("React", "61DAFB", "react");
    expect(url).toBe(`https://${SHIELDS_HOST}/badge/React-61DAFB?style=flat&logo=react&logoColor=white`);
  });

  it("validates approved image hosts", () => {
    expect(isApprovedImageUrl(`https://${SIMPLE_ICONS_HOST}/npm/simple-icons@14/icons/react.svg`)).toBe(true);
    expect(isApprovedImageUrl(`https://${SHIELDS_HOST}/badge/react-blue`)).toBe(true);
    expect(isApprovedImageUrl("https://avatars.githubusercontent.com/u/12345")).toBe(true);

    expect(isApprovedImageUrl("http://cdn.jsdelivr.net/test.svg")).toBe(false);
    expect(isApprovedImageUrl("https://malicious.example.com/icon.svg")).toBe(false);
    expect(isApprovedImageUrl("javascript:alert(1)")).toBe(false);
  });
});
