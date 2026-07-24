import { describe, it, expect } from "vitest";
import { communityTemplate } from "./community";
import { STUDENT_DEVELOPER_SAMPLE } from "@/data/sample-profiles";

describe("Community Template Generator", () => {
  it("generates valid community markdown output ending in exactly one newline", () => {
    const md = communityTemplate.generate(STUDENT_DEVELOPER_SAMPLE);
    expect(md).toContain("# 👋 Hi, I'm Taylor Chen");
    expect(md).toContain("### 🤝 Community & Collaboration");
    expect(md).toContain("### 📫 How to Reach Me");
    expect(md.endsWith("\n")).toBe(true);
    expect(md.endsWith("\n\n")).toBe(false);
  });

  it("omits empty optional sections cleanly", () => {
    const minimalProfile = {
      ...STUDENT_DEVELOPER_SAMPLE,
      basics: {
        ...STUDENT_DEVELOPER_SAMPLE.basics,
        name: "Advocate",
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
    const md = communityTemplate.generate(minimalProfile);
    expect(md).toContain("# 👋 Hi, I'm Advocate");
    expect(md).not.toContain("### 🤝 Community & Collaboration");
    expect(md.endsWith("\n")).toBe(true);
  });
});
