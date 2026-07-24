import { describe, it, expect } from "vitest";
import { portfolioTemplate } from "./portfolio";
import type { ProfileData } from "@/types/profile";

describe("Portfolio Template", () => {
  const fullProfile: ProfileData = {
    basics: {
      name: "Sarah Designer",
      headline: "Full-Stack Product Developer",
      location: "Toronto, Canada",
      avatarUrl: undefined,
    },
    about: {
      bio: "Crafting beautiful web applications and user interfaces.",
      currentWork: "Building SaaS analytics dashboard",
      currentlyLearning: "Next.js App Router",
      collaborationInterests: undefined,
      askMeAbout: undefined,
      funFact: undefined,
    },
    skills: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    tools: ["Figma", "Vercel", "Git"],
    projects: [
      {
        id: "p1",
        name: "Analytics Pro",
        description: "Real-time user engagement analytics platform.",
        repositoryUrl: "https://github.com/sarah/analytics-pro",
        liveUrl: "https://analyticspro.example.com",
        technologies: ["React", "Tailwind", "PostgreSQL"],
      },
    ],
    socialLinks: [
      { id: "s1", platform: "portfolio", label: "Website", value: "https://sarah.dev" },
    ],
    github: {
      username: "sarahdev",
      showStats: true,
      showTopLanguages: true,
      showStreak: true,
      hidePrivateStats: false,
    },
    preferences: {
      enabledSections: ["hero", "projects", "about", "skills", "contact"],
      sectionOrder: ["hero", "projects", "about", "skills", "contact"],
    },
  };

  it("generates projects-first portfolio markdown layout cleanly", () => {
    const markdown = portfolioTemplate.generate(fullProfile);

    expect(markdown).toContain("# Sarah Designer — Portfolio & Showcase");
    expect(markdown).toContain("## 💼 Featured Showcase & Applications");
    expect(markdown).toContain("### 🚀 Analytics Pro");
    expect(markdown).toContain("[Live Application](https://analyticspro.example.com)");
    expect(markdown).toContain("[Source Code](https://github.com/sarah/analytics-pro)");

    // Assert Projects section appears BEFORE About/Background section for Portfolio
    const projectsIndex = markdown.indexOf("Featured Showcase");
    const aboutIndex = markdown.indexOf("Background & Focus");
    expect(projectsIndex).toBeGreaterThan(-1);
    expect(aboutIndex).toBeGreaterThan(-1);
    expect(projectsIndex).toBeLessThan(aboutIndex);

    expect(markdown.endsWith("\n")).toBe(true);
  });

  it("omits missing project links and empty sections cleanly", () => {
    const minimalProfile: ProfileData = {
      ...fullProfile,
      about: { bio: undefined, currentWork: undefined, currentlyLearning: undefined, collaborationInterests: undefined, askMeAbout: undefined, funFact: undefined },
      projects: [],
      skills: [],
      tools: [],
      socialLinks: [],
      github: { username: undefined, showStats: false, showTopLanguages: false, showStreak: false, hidePrivateStats: false },
    };

    const markdown = portfolioTemplate.generate(minimalProfile);

    expect(markdown).toContain("# Sarah Designer");
    expect(markdown).not.toContain("Featured Showcase & Applications");
    expect(markdown).not.toContain("Languages & Frameworks");
    expect(markdown.endsWith("\n")).toBe(true);
  });
});
