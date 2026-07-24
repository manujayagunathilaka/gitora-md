import { describe, it, expect } from "vitest";
import { profileDataSchema } from "@/schemas/profile-schema";
import { minimalTemplate } from "./minimal";

describe("minimalTemplate", () => {
  it("renders a complete profile correctly in section order", () => {
    const profile = profileDataSchema.parse({
      basics: {
        name: "Jane Dev",
        headline: "Senior Software Engineer",
        location: "San Francisco, CA",
      },
      about: {
        bio: "Passionate open-source builder.",
        currentWork: "Gitora.md",
        currentlyLearning: "Rust",
      },
      skills: ["TypeScript", "React"],
      tools: ["VS Code", "Git"],
      projects: [
        {
          id: "p1",
          name: "Project One",
          description: "An awesome project.",
          repositoryUrl: "https://github.com/example/p1",
          technologies: ["Next.js"],
        },
      ],
      socialLinks: [
        { id: "s1", platform: "github", value: "https://github.com/janedev" },
        { id: "s2", platform: "email", value: "jane@example.com" },
      ],
    });

    const output = minimalTemplate.generate(profile);

    expect(output).toContain("# Jane Dev");
    expect(output).toContain("Senior Software Engineer");
    expect(output).toContain("Based in San Francisco, CA");
    expect(output).toContain("## About");
    expect(output).toContain("Passionate open-source builder.");
    expect(output).toContain("## Skills");
    expect(output).toContain("`TypeScript` `React`");
    expect(output).toContain("## Projects");
    expect(output).toContain("**Project One**");
    expect(output).toContain("## Contact");
    expect(output).not.toContain("GitHub Stats");
    expect(output.endsWith("\n")).toBe(true);
    expect(output.endsWith("\n\n")).toBe(false);
  });

  it("renders only hero section for a minimal valid profile", () => {
    const profile = profileDataSchema.parse({
      basics: { name: "Bob Minimal" },
    });

    const output = minimalTemplate.generate(profile);

    expect(output).toBe("# Bob Minimal\n");
    expect(output).not.toContain("## About");
    expect(output).not.toContain("## Skills");
  });

  it("respects section disabling and custom section ordering", () => {
    const profile = profileDataSchema.parse({
      basics: { name: "Custom Order" },
      about: { bio: "My bio text" },
      skills: ["Python"],
      preferences: {
        enabledSections: ["skills", "hero"],
        sectionOrder: ["skills", "hero", "about"],
      },
    });

    const output = minimalTemplate.generate(profile);
    const skillsPos = output.indexOf("## Skills");
    const heroPos = output.indexOf("# Custom Order");

    expect(skillsPos).toBeGreaterThan(-1);
    expect(heroPos).toBeGreaterThan(-1);
    expect(skillsPos).toBeLessThan(heroPos);
    expect(output).not.toContain("My bio text");
  });

  it("handles Unicode characters and Markdown escaping safely", () => {
    const profile = profileDataSchema.parse({
      basics: {
        name: "සිංහල Dev <script>",
        headline: "Special *bold* & <tag>",
      },
    });

    const output = minimalTemplate.generate(profile);
    expect(output).toContain("සිංහල Dev");
    expect(output).toContain("\\<script\\>");
    expect(output).toContain("Special \\*bold\\* & \\<tag\\>");
  });

  it("does not mutate the profile input object", () => {
    const profile = profileDataSchema.parse({
      basics: { name: "Immutable Test" },
      skills: ["React"],
    });

    const copyBefore = JSON.parse(JSON.stringify(profile));
    minimalTemplate.generate(profile);
    expect(profile).toEqual(copyBefore);
  });
});
