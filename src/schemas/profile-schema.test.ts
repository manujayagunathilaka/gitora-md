import { describe, it, expect } from "vitest";
import { profileDataSchema } from "./profile-schema";

describe("profileDataSchema", () => {
  it("parses minimal valid input with explicit centralized defaults", () => {
    const parsed = profileDataSchema.parse({
      basics: {
        name: "  Jane Doe  ",
      },
    });

    expect(parsed.basics.name).toBe("Jane Doe");
    expect(parsed.basics.headline).toBeUndefined();
    expect(parsed.about.bio).toBeUndefined();
    expect(parsed.skills).toEqual([]);
    expect(parsed.tools).toEqual([]);
    expect(parsed.projects).toEqual([]);
    expect(parsed.socialLinks).toEqual([]);
    expect(parsed.github.showStats).toBe(true);
    expect(parsed.preferences.enabledSections).toHaveLength(8);
    expect(parsed.preferences.sectionOrder).toHaveLength(8);
  });

  it("trims surrounding whitespace and converts empty optional strings to undefined", () => {
    const parsed = profileDataSchema.parse({
      basics: {
        name: "John Smith",
        headline: "   ",
        location: "",
      },
      about: {
        bio: "   ",
      },
    });

    expect(parsed.basics.name).toBe("John Smith");
    expect(parsed.basics.headline).toBeUndefined();
    expect(parsed.basics.location).toBeUndefined();
    expect(parsed.about.bio).toBeUndefined();
  });

  it("deduplicates skills and tools case-insensitively", () => {
    const parsed = profileDataSchema.parse({
      basics: { name: "Developer" },
      skills: ["React", "TypeScript", "react", "TYPESCRIPT", "Next.js"],
      tools: ["VS Code", "Git", "vs code"],
    });

    expect(parsed.skills).toEqual(["React", "TypeScript", "Next.js"]);
    expect(parsed.tools).toEqual(["VS Code", "Git"]);
  });

  it("validates safe web URLs and rejects unsafe schemes (javascript:, data:, vbscript:, file:)", () => {
    expect(() =>
      profileDataSchema.parse({
        basics: {
          name: "Test",
          avatarUrl: "javascript:alert(1)",
        },
      })
    ).toThrow();

    expect(() =>
      profileDataSchema.parse({
        basics: {
          name: "Test",
          avatarUrl: "JavaScripT:alert(1)",
        },
      })
    ).toThrow();

    expect(() =>
      profileDataSchema.parse({
        basics: {
          name: "Test",
          avatarUrl: "data:text/html,<script>alert(1)</script>",
        },
      })
    ).toThrow();

    expect(() =>
      profileDataSchema.parse({
        basics: {
          name: "Test",
          avatarUrl: "file:///etc/passwd",
        },
      })
    ).toThrow();
  });

  it("rejects mailto URLs in web URL fields", () => {
    expect(() =>
      profileDataSchema.parse({
        basics: {
          name: "Test",
          avatarUrl: "mailto:user@example.com",
        },
      })
    ).toThrow();
  });

  it("validates email platform social links correctly", () => {
    const valid = profileDataSchema.parse({
      basics: { name: "Test" },
      socialLinks: [
        {
          id: "email-1",
          platform: "email",
          value: "user@example.com",
        },
      ],
    });
    expect(valid.socialLinks[0].value).toBe("user@example.com");

    expect(() =>
      profileDataSchema.parse({
        basics: { name: "Test" },
        socialLinks: [
          {
            id: "email-1",
            platform: "email",
            value: "not-an-email",
          },
        ],
      })
    ).toThrow();
  });

  it("rejects duplicate project IDs and social link IDs", () => {
    expect(() =>
      profileDataSchema.parse({
        basics: { name: "Test" },
        projects: [
          { id: "proj-1", name: "Project A", technologies: [] },
          { id: "proj-1", name: "Project B", technologies: [] },
        ],
      })
    ).toThrow();

    expect(() =>
      profileDataSchema.parse({
        basics: { name: "Test" },
        socialLinks: [
          { id: "link-1", platform: "github", value: "https://github.com/a" },
          { id: "link-1", platform: "linkedin", value: "https://linkedin.com/in/b" },
        ],
      })
    ).toThrow();
  });

  it("validates GitHub username format", () => {
    const valid = profileDataSchema.parse({
      basics: { name: "Test" },
      github: { username: "valid-user-123" },
    });
    expect(valid.github.username).toBe("valid-user-123");

    expect(() =>
      profileDataSchema.parse({
        basics: { name: "Test" },
        github: { username: "-invalid-lead-hyphen" },
      })
    ).toThrow();
  });

  it("appends missing valid sections to sectionOrder", () => {
    const parsed = profileDataSchema.parse({
      basics: { name: "Test" },
      preferences: {
        enabledSections: ["hero", "about"],
        sectionOrder: ["about", "hero"],
      },
    });

    expect(parsed.preferences.sectionOrder[0]).toBe("about");
    expect(parsed.preferences.sectionOrder[1]).toBe("hero");
    expect(parsed.preferences.sectionOrder).toHaveLength(8);
  });

  it("does not mutate the original input object", () => {
    const rawInput = {
      basics: { name: "  Original Name  " },
      skills: ["React", "react"],
    };
    const inputCopy = JSON.parse(JSON.stringify(rawInput));

    const parsed = profileDataSchema.parse(rawInput);
    expect(rawInput).toEqual(inputCopy);
    expect(parsed.basics.name).toBe("Original Name");
  });
});
