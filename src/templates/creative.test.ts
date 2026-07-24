import { describe, it, expect } from "vitest";
import { profileDataSchema } from "@/schemas/profile-schema";
import { creativeTemplate } from "./creative";

describe("creativeTemplate", () => {
  it("renders expressive blockquote hero and fun-fact callout box", () => {
    const profile = profileDataSchema.parse({
      basics: {
        name: "Morgan Creative",
        headline: "UX & Software Architect",
        location: "Colombo",
      },
      about: {
        funFact: "Enjoys solving 3D puzzles",
      },
    });

    const output = creativeTemplate.generate(profile);

    expect(output).toContain("# 🚀 Morgan Creative");
    expect(output).toContain("> **UX &amp; Software Architect**");
    expect(output).toContain("> 💡 **Fun Fact**: Enjoys solving 3D puzzles");
    expect(output.endsWith("\n")).toBe(true);
  });

  it("safely escapes HTML tags in creative spotlight", () => {
    const profile = profileDataSchema.parse({
      basics: { name: "Design <Master>" },
    });

    const output = creativeTemplate.generate(profile);
    expect(output).toContain("Design &lt;Master&gt;");
  });
});
