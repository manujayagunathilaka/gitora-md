import { describe, it, expect } from "vitest";
import { profileDataSchema } from "@/schemas/profile-schema";
import {
  generateClassicHero,
  generateCenteredHero,
  generateTerminalHero,
  generateCreativeHero,
  generateIconTechnologyRow,
  generateCategorizedTechnologyGroups,
  generateSimpleProjectList,
  generateDetailedProjectList,
  generateShowcaseProjects,
  generateListContact,
  generateInlineContact,
  generateCenteredContact,
} from "@/lib/markdown-blocks";
import { getTechnologyById } from "@/data/technology-catalog";

const MOCK_PROFILE = profileDataSchema.parse({
  basics: { name: "Alex Morgan", headline: "Full-Stack Engineer", location: "Colombo", avatarUrl: "" },
  about: { bio: "Passionate developer.", currentWork: "", currentlyLearning: "", collaborationInterests: "", askMeAbout: "", funFact: "Loves chess" },
  skills: ["TypeScript", "React"],
  tools: ["Git", "Docker"],
  projects: [
    { id: "p1", name: "Gitora.md", description: "README Builder", repositoryUrl: "https://github.com/alex/gitora", liveUrl: "", technologies: ["TypeScript"] }
  ],
  socialLinks: [
    { id: "s1", platform: "github", label: "GitHub", value: "https://github.com/alex" }
  ],
  github: { username: "alexmorgan", showStats: true, showTopLanguages: true, showStreak: true, hidePrivateStats: false },
  preferences: { enabledSections: ["hero", "about", "skills", "projects", "contact"], sectionOrder: ["hero", "about", "skills", "projects", "contact"] }
});

describe("Visual Block Architecture Generators", () => {
  it("generateClassicHero formats clean classic title and subtitle", () => {
    const out = generateClassicHero(MOCK_PROFILE);
    expect(out).toContain("# Alex Morgan");
    expect(out).toContain("Full-Stack Engineer • 📍 Colombo");
  });

  it("generateCenteredHero formats centered HTML container", () => {
    const out = generateCenteredHero(MOCK_PROFILE);
    expect(out).toContain('<div align="center">');
    expect(out).toContain("# Alex Morgan");
    expect(out).toContain("</div>");
  });

  it("generateTerminalHero formats bash code block header", () => {
    const out = generateTerminalHero(MOCK_PROFILE);
    expect(out).toContain("```bash");
    expect(out).toContain("$ whoami");
    expect(out).toContain("Full-Stack Engineer");
  });

  it("generateCreativeHero formats blockquote headline and location badge", () => {
    const out = generateCreativeHero(MOCK_PROFILE);
    expect(out).toContain("# 🚀 Alex Morgan");
    expect(out).toContain("> **Full-Stack Engineer**");
  });

  it("generateIconTechnologyRow generates version-pinned Gitora SVG HTML image tags", () => {
    const origEnable = process.env.NEXT_PUBLIC_ENABLE_GITORA_ICONS;
    const origBase = process.env.NEXT_PUBLIC_GITORA_ASSET_BASE_URL;
    process.env.NEXT_PUBLIC_ENABLE_GITORA_ICONS = "true";
    process.env.NEXT_PUBLIC_GITORA_ASSET_BASE_URL = "https://gitora-md.vercel.app";

    const techItems = [getTechnologyById("typescript")!, getTechnologyById("react")!];
    const out = generateIconTechnologyRow(techItems, "center", 24);

    process.env.NEXT_PUBLIC_ENABLE_GITORA_ICONS = origEnable;
    process.env.NEXT_PUBLIC_GITORA_ASSET_BASE_URL = origBase;

    expect(out).toContain('<p align="center">');
    expect(out).toContain('/assets/icons/v1/typescript.svg');
    expect(out).toContain('width="24" height="24"');
  });

  it("generateCategorizedTechnologyGroups groups technologies by category", () => {
    const out = generateCategorizedTechnologyGroups(["typescript", "react", "docker"], "code-pills");
    expect(out).toContain("### Languages");
    expect(out).toContain("`TypeScript`");
    expect(out).toContain("### Frontend");
    expect(out).toContain("`React`");
    expect(out).toContain("### DevOps");
    expect(out).toContain("`Docker`");
  });

  it("generateSimpleProjectList and generateDetailedProjectList format project lists", () => {
    const simple = generateSimpleProjectList(MOCK_PROFILE.projects);
    expect(simple).toContain("- **Gitora.md**: README Builder");

    const detailed = generateDetailedProjectList(MOCK_PROFILE.projects);
    expect(detailed).toContain("### Gitora.md");
    expect(detailed).toContain("`TypeScript`");
  });

  it("generateShowcaseProjects renders blockquote card structure", () => {
    const out = generateShowcaseProjects(MOCK_PROFILE.projects);
    expect(out).toContain("> ### 🛠️ Gitora.md");
    expect(out).toContain("> README Builder");
    expect(out).toContain("[Source Code](https://github.com/alex/gitora)");
  });

  it("generateListContact, generateInlineContact, and generateCenteredContact format contacts", () => {
    const list = generateListContact(MOCK_PROFILE.socialLinks, MOCK_PROFILE.github);
    expect(list).toContain("- **GitHub**: [github/alexmorgan](https://github.com/alexmorgan)");

    const inline = generateInlineContact(MOCK_PROFILE.socialLinks, MOCK_PROFILE.github);
    expect(inline).toContain("[GitHub](https://github.com/alexmorgan)");

    const centered = generateCenteredContact(MOCK_PROFILE.socialLinks, MOCK_PROFILE.github);
    expect(centered).toContain('<p align="center">');
    expect(centered).toContain("[GitHub](https://github.com/alexmorgan)");
  });
});
