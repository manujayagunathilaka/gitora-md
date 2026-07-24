import type { ProfileData } from "@/types/profile";

export const FULL_STACK_DEVELOPER_SAMPLE: ProfileData = {
  basics: {
    name: "Alex Morgan",
    headline: "Senior Full Stack Engineer & Open Source Contributor",
    location: "San Francisco, CA",
    avatarUrl: "https://github.com/github.png",
  },
  about: {
    bio: "Passionate developer building fast, accessible web applications and developer tools.",
    currentWork: "Gitora.md Open Source Builder",
    currentlyLearning: "Rust & WebAssembly",
    collaborationInterests: "Open source developer tooling",
    askMeAbout: "React, Next.js, and TypeScript",
    funFact: "I love coffee and mechanical keyboards.",
  },
  skills: ["TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS"],
  tools: ["Git", "Docker", "VS Code", "GitHub Actions"],
  projects: [
    {
      id: "p1",
      name: "Awesome Web Tool",
      description: "A high-performance developer tool built with Next.js and TypeScript.",
      repositoryUrl: "https://github.com/example/awesome-web-tool",
      liveUrl: "https://example.com/demo",
      technologies: ["Next.js", "TypeScript", "Tailwind"],
    },
  ],
  socialLinks: [
    { id: "s1", platform: "github", label: "GitHub", value: "https://github.com/alexmorgan" },
    { id: "s2", platform: "linkedin", label: "LinkedIn", value: "https://linkedin.com/in/alexmorgan" },
  ],
  github: {
    username: "alexmorgan",
    showStats: true,
    showTopLanguages: true,
    showStreak: true,
    hidePrivateStats: false,
  },
  preferences: {
    enabledSections: ["hero", "about", "current", "skills", "tools", "projects", "contact"],
    sectionOrder: ["hero", "about", "current", "skills", "tools", "projects", "contact"],
  },
};

export const OPEN_SOURCE_MAINTAINER_SAMPLE: ProfileData = {
  ...FULL_STACK_DEVELOPER_SAMPLE,
  basics: {
    name: "Jordan Lee",
    headline: "Open Source Maintainer & CLI Tooling Creator",
    location: "Berlin, Germany",
    avatarUrl: undefined,
  },
  about: {
    bio: "Building resilient open-source tools for developer productivity.",
    currentWork: "CLI Framework v2",
    currentlyLearning: "Zig Systems Programming",
    collaborationInterests: undefined,
    askMeAbout: undefined,
    funFact: undefined,
  },
};

export const STUDENT_DEVELOPER_SAMPLE: ProfileData = {
  ...FULL_STACK_DEVELOPER_SAMPLE,
  basics: {
    name: "Taylor Chen",
    headline: "Computer Science Student & Aspiring Software Developer",
    location: "Seattle, WA",
    avatarUrl: undefined,
  },
  about: {
    bio: "Computer Science student passionate about web development and algorithms.",
    currentWork: "University Capstone Project",
    currentlyLearning: "System Architecture & Operating Systems",
    collaborationInterests: "Student developer communities",
    askMeAbout: "Web development basics",
    funFact: undefined,
  },
};

export const SAMPLE_PROFILES_MAP: Record<string, ProfileData> = {
  "full-stack-developer": FULL_STACK_DEVELOPER_SAMPLE,
  "open-source-maintainer": OPEN_SOURCE_MAINTAINER_SAMPLE,
  "student-developer": STUDENT_DEVELOPER_SAMPLE,
};

export function getSampleProfile(id: string): ProfileData {
  return SAMPLE_PROFILES_MAP[id] || FULL_STACK_DEVELOPER_SAMPLE;
}
