import { describe, it, expect } from "vitest";
import { openSourceTemplate } from "./open-source";
import type { ProfileData } from "@/types/profile";

describe("Open Source Template", () => {
  const fullProfile: ProfileData = {
    basics: {
      name: "Alex Maintainer",
      headline: "Open Source Advocate & Core Contributor",
      location: "Berlin, Germany",
      avatarUrl: undefined,
    },
    about: {
      bio: "Maintaining developer tooling and CLI utility packages.",
      currentWork: "Refactoring AST parser",
      currentlyLearning: "Zig",
      collaborationInterests: undefined,
      askMeAbout: undefined,
      funFact: undefined,
    },
    skills: ["TypeScript", "Rust", "Node.js"],
    tools: ["Git", "GitHub Actions", "Neovim"],
    projects: [
      {
        id: "p1",
        name: "Fast-CLI",
        description: "Zero-config CLI builder for TypeScript.",
        repositoryUrl: "https://github.com/alex/fast-cli",
        liveUrl: "",
        technologies: ["TypeScript", "Node.js"],
      },
    ],
    socialLinks: [
      { id: "s1", platform: "x", label: "X", value: "https://x.com/alexdev" },
    ],
    github: {
      username: "alexdev",
      showStats: true,
      showTopLanguages: true,
      showStreak: true,
      hidePrivateStats: false,
    },
    preferences: {
      enabledSections: ["hero", "about", "projects", "skills", "contact"],
      sectionOrder: ["hero", "about", "projects", "skills", "contact"],
    },
  };

  it("generates open-source maintainer markdown cleanly using available ProfileData", () => {
    const markdown = openSourceTemplate.generate(fullProfile);

    expect(markdown).toContain("# 👋 Hi, I'm Alex Maintainer");
    expect(markdown).toContain("## 📦 Repository Spotlight");
    expect(markdown).toContain("[Source Code & Repository](https://github.com/alex/fast-cli)");
    expect(markdown).toContain("`TypeScript` `Node.js`");
    expect(markdown).not.toContain("10k Stars");
    expect(markdown.endsWith("\n")).toBe(true);
  });

  it("omits empty sections cleanly", () => {
    const minimalProfile: ProfileData = {
      ...fullProfile,
      about: { bio: undefined, currentWork: undefined, currentlyLearning: undefined, collaborationInterests: undefined, askMeAbout: undefined, funFact: undefined },
      projects: [],
      skills: [],
      tools: [],
      socialLinks: [],
      github: { username: undefined, showStats: false, showTopLanguages: false, showStreak: false, hidePrivateStats: false },
    };

    const markdown = openSourceTemplate.generate(minimalProfile);

    expect(markdown).toContain("# 👋 Hi, I'm Alex Maintainer");
    expect(markdown).not.toContain("## 📦 Repository Spotlight");
    expect(markdown).not.toContain("## 🛠️ Languages & Frameworks");
    expect(markdown.endsWith("\n")).toBe(true);
  });
});
