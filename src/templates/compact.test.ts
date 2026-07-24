import { describe, it, expect } from "vitest";
import { compactTemplate } from "./compact";
import { FULL_STACK_DEVELOPER_SAMPLE } from "@/data/sample-profiles";

describe("Compact Template Generator", () => {
  it("generates valid concise markdown output ending in exactly one newline", () => {
    const md = compactTemplate.generate(FULL_STACK_DEVELOPER_SAMPLE);
    expect(md).toContain("# Alex Morgan — Senior Full Stack Engineer & Open Source Contributor");
    expect(md).toContain("**Stack**:");
    expect(md).toContain("### Projects");
    expect(md.endsWith("\n")).toBe(true);
    expect(md.endsWith("\n\n")).toBe(false);
  });

  it("omits empty optional sections cleanly", () => {
    const minimalProfile = {
      ...FULL_STACK_DEVELOPER_SAMPLE,
      basics: {
        ...FULL_STACK_DEVELOPER_SAMPLE.basics,
        name: "Compact Dev",
        headline: undefined,
        location: undefined,
        avatarUrl: undefined,
      },
      about: {
        bio: undefined,
        currentWork: undefined,
        currentlyLearning: undefined,
        collaborationInterests: undefined,
        askMeAbout: undefined,
        funFact: undefined,
      },
      skills: [],
      tools: [],
      projects: [],
      socialLinks: [],
    };
    const md = compactTemplate.generate(minimalProfile);
    expect(md).toContain("# Compact Dev");
    expect(md).not.toContain("**Stack**:");
    expect(md).not.toContain("### Projects");
    expect(md.endsWith("\n")).toBe(true);
  });
});
