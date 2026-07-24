import { describe, it, expect } from "vitest";
import { profileDataSchema } from "@/schemas/profile-schema";
import { modernTemplate } from "./modern";

describe("modernTemplate", () => {
  it("renders a complete profile with modern tech pills and emojis", () => {
    const profile = profileDataSchema.parse({
      basics: {
        name: "Alex Modern",
        headline: "Fullstack Developer",
      },
      skills: ["React", "Node.js"],
      tools: ["Docker", "K8s"],
      projects: [
        {
          id: "p1",
          name: "Modern App",
          description: "Cool app",
          liveUrl: "https://modern.app",
          technologies: ["React"],
        },
      ],
      socialLinks: [
        { id: "s1", platform: "github", value: "https://github.com/alex" },
      ],
    });

    const output = modernTemplate.generate(profile);

    expect(output).toContain("# Hi there, I'm Alex Modern 👋");
    expect(output).toContain("> Fullstack Developer");
    expect(output).toContain("## 🛠️ Languages & Frameworks");
    expect(output).toContain("`React` `Node.js`");
    expect(output).toContain("## 🧰 Tools & Platforms");
    expect(output).toContain("`Docker` `K8s`");
    expect(output).toContain("### Modern App");
    expect(output).toContain("[Live Demo](https://modern.app)");
    expect(output.endsWith("\n")).toBe(true);
  });

  it("omits empty sections cleanly", () => {
    const profile = profileDataSchema.parse({
      basics: { name: "Alex Modern" },
    });

    const output = modernTemplate.generate(profile);
    expect(output).toContain("# Hi there, I'm Alex Modern 👋");
    expect(output).not.toContain("## ⚡ About Me");
    expect(output).not.toContain("## 🛠️ Languages & Frameworks");
  });
});
