import { describe, it, expect } from "vitest";
import { professionalTemplate } from "./professional";
import type { ProfileData } from "@/types/profile";

describe("Professional Template", () => {
  const fullProfile: ProfileData = {
    basics: {
      name: "David Miller",
      headline: "Staff Software Engineer",
      location: "San Francisco, CA",
      avatarUrl: undefined,
    },
    about: {
      bio: "Experienced backend engineer focused on distributed systems and API design.",
      currentWork: "Building high-throughput microservices",
      currentlyLearning: "Rust & WebAssembly",
      collaborationInterests: undefined,
      askMeAbout: undefined,
      funFact: undefined,
    },
    skills: ["Go", "TypeScript", "PostgreSQL", "Docker"],
    tools: ["Git", "Kubernetes", "VS Code"],
    projects: [
      {
        id: "p1",
        name: "Distributed Queue",
        description: "A lightweight pub-sub broker built with Go.",
        repositoryUrl: "https://github.com/david/queue",
        liveUrl: "",
        technologies: ["Go", "gRPC"],
      },
    ],
    socialLinks: [
      { id: "s1", platform: "linkedin", label: "LinkedIn", value: "https://linkedin.com/in/david" },
    ],
    github: {
      username: "davidm",
      showStats: true,
      showTopLanguages: true,
      showStreak: true,
      hidePrivateStats: false,
    },
    preferences: {
      enabledSections: ["hero", "about", "skills", "projects", "contact"],
      sectionOrder: ["hero", "about", "skills", "projects", "contact"],
    },
  };

  it("generates recruiter-friendly markdown without artificial executive titles or emojis", () => {
    const markdown = professionalTemplate.generate(fullProfile);

    expect(markdown).toContain("# David Miller");
    expect(markdown).toContain("**Staff Software Engineer**");
    expect(markdown).toContain("## Professional Summary");
    expect(markdown).toContain("## Core Competencies & Technical Stack");
    expect(markdown).toContain("## Selected Projects & Systems");
    expect(markdown).not.toContain("Executive Profile");
    expect(markdown.endsWith("\n")).toBe(true);
  });

  it("handles minimal profile cleanly without empty sections", () => {
    const minimalProfile: ProfileData = {
      ...fullProfile,
      about: { bio: undefined, currentWork: undefined, currentlyLearning: undefined, collaborationInterests: undefined, askMeAbout: undefined, funFact: undefined },
      skills: [],
      tools: [],
      projects: [],
      socialLinks: [],
      github: { username: undefined, showStats: false, showTopLanguages: false, showStreak: false, hidePrivateStats: false },
    };

    const markdown = professionalTemplate.generate(minimalProfile);

    expect(markdown).toContain("# David Miller");
    expect(markdown).not.toContain("## Professional Summary");
    expect(markdown).not.toContain("## Core Competencies");
    expect(markdown).not.toContain("## Selected Projects");
    expect(markdown.endsWith("\n")).toBe(true);
  });
});
