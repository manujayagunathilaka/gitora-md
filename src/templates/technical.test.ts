import { describe, it, expect } from "vitest";
import { profileDataSchema } from "@/schemas/profile-schema";
import { technicalTemplate } from "./technical";

describe("technicalTemplate", () => {
  it("renders terminal prompt hero block and categorized stack", () => {
    const profile = profileDataSchema.parse({
      basics: {
        name: "Alex Dev",
        headline: "Systems Engineer",
        location: "Colombo",
      },
      skills: ["typescript", "postgresql", "docker"],
    });

    const output = technicalTemplate.generate(profile);

    expect(output).toContain("```bash");
    expect(output).toContain("$ whoami");
    expect(output).toContain("Systems Engineer");
    expect(output).toContain("## Technical Architecture & Stack");
    expect(output).toContain("### Languages");
    expect(output).toContain("### Databases");
    expect(output.endsWith("\n")).toBe(true);
  });

  it("safely escapes HTML tags in system overview", () => {
    const profile = profileDataSchema.parse({
      basics: { name: "Safe <User>" },
      about: { bio: "Core <kernel> developer" },
    });

    const output = technicalTemplate.generate(profile);
    expect(output).toContain("Safe &lt;User&gt;");
    expect(output).toContain("Core &lt;kernel&gt; developer");
  });
});
