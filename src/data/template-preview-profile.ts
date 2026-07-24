import { profileDataSchema, type ProfileData } from "@/schemas/profile-schema";

/**
 * Centralized, safe sample profile data used strictly for template gallery previews.
 */
export const TEMPLATE_PREVIEW_PROFILE: ProfileData = profileDataSchema.parse({
  basics: {
    name: "Alex Morgan",
    headline: "Senior Full Stack Engineer & Open Source Contributor",
    location: "San Francisco, CA",
  },
  about: {
    bio: "Passionate developer building fast, accessible web applications and developer tools.",
    currentWork: "Gitora.md Open Source",
    currentlyLearning: "Rust & WebAssembly",
  },
  skills: ["TypeScript", "React", "Next.js", "Node.js", "Python"],
  tools: ["VS Code", "Git", "Docker", "Tailwind CSS"],
  projects: [
    {
      id: "proj-sample-1",
      name: "Awesome Web Tool",
      description: "A high-performance developer tool built with Next.js and TypeScript.",
      repositoryUrl: "https://github.com/example/awesome-tool",
      technologies: ["TypeScript", "Next.js"],
    },
  ],
  socialLinks: [
    {
      id: "social-sample-1",
      platform: "github",
      label: "GitHub",
      value: "https://github.com/alexmorgan",
    },
    {
      id: "social-sample-2",
      platform: "email",
      label: "Email",
      value: "alex@example.com",
    },
  ],
  github: {
    username: "alexmorgan",
    showStats: true,
    showTopLanguages: true,
    showStreak: true,
    hidePrivateStats: false,
  },
  preferences: {
    enabledSections: [
      "hero",
      "about",
      "current",
      "skills",
      "tools",
      "projects",
      "contact",
    ],
    sectionOrder: [
      "hero",
      "about",
      "current",
      "skills",
      "tools",
      "projects",
      "contact",
    ],
  },
});
