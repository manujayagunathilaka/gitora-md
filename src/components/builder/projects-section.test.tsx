import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import { useForm } from "react-hook-form";
import { ProjectsSection } from "./projects-section";
import { DEFAULT_PROFILE_DRAFT, ProfileDraft } from "@/schemas/draft-schema";

function TestWrapper() {
  const form = useForm<ProfileDraft>({
    defaultValues: {
      ...DEFAULT_PROFILE_DRAFT,
      projects: [
        {
          id: "p1",
          name: "Test App",
          description: "",
          repositoryUrl: "",
          liveUrl: "",
          technologies: [],
        },
      ],
    },
  });

  return <ProjectsSection form={form} />;
}

describe("ProjectsSection Comma Input Handling", () => {
  it("allows typing commas and spaces in Technologies input field without stripping them", () => {
    render(<TestWrapper />);
    const techInput = screen.getByLabelText(/Technologies \(comma separated\)/i) as HTMLInputElement;

    fireEvent.change(techInput, { target: { value: "React, " } });
    expect(techInput.value).toBe("React, ");

    fireEvent.change(techInput, { target: { value: "React, TypeScript" } });
    expect(techInput.value).toBe("React, TypeScript");
  });
});
