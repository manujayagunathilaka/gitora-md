import { describe, it, expect } from "vitest";
import { DEFAULT_PROFILE_DRAFT, ProfileDraft } from "@/schemas/draft-schema";
import {
  isBlankProject,
  isBlankSocialLink,
  isPartiallyInvalidProject,
  isPartiallyInvalidSocialLink,
  prepareExportInput,
  preparePreviewProfile,
} from "./profile-normalization";

describe("profile-normalization helpers", () => {
  it("detects completely blank projects and social links", () => {
    const blankProj = {
      id: "p1",
      name: "",
      description: "",
      repositoryUrl: "",
      liveUrl: "",
      technologies: [],
    };
    expect(isBlankProject(blankProj)).toBe(true);

    const namedProj = { ...blankProj, name: "Gitora" };
    expect(isBlankProject(namedProj)).toBe(false);

    const blankSocial = { id: "s1", platform: "github" as const, label: "", value: "" };
    expect(isBlankSocialLink(blankSocial)).toBe(true);

    const filledSocial = { ...blankSocial, value: "https://github.com/user" };
    expect(isBlankSocialLink(filledSocial)).toBe(false);
  });

  it("detects partially invalid projects and social links", () => {
    const invalidProj = {
      id: "p1",
      name: "",
      description: "Described without name",
      repositoryUrl: "",
      liveUrl: "",
      technologies: [],
    };
    expect(isPartiallyInvalidProject(invalidProj)).toBe(true);

    const invalidSocial = {
      id: "s1",
      platform: "github" as const,
      label: "GitHub",
      value: "javascript:alert(1)", // unsafe scheme
    };
    expect(isPartiallyInvalidSocialLink(invalidSocial)).toBe(true);
  });

  it("filters completely blank items in prepareExportInput", () => {
    const draft: ProfileDraft = {
      ...DEFAULT_PROFILE_DRAFT,
      basics: { ...DEFAULT_PROFILE_DRAFT.basics, name: "Alice" },
      projects: [
        { id: "p1", name: "", description: "", repositoryUrl: "", liveUrl: "", technologies: [] },
        { id: "p2", name: "Valid App", description: "Awesome", repositoryUrl: "https://example.com", liveUrl: "", technologies: [] },
      ],
    };

    const prepared = prepareExportInput(draft);
    expect(prepared.projects).toHaveLength(1);
    expect(prepared.projects?.[0]?.name).toBe("Valid App");
  });

  it("prepares valid preview profile for name-only profile", () => {
    const draft: ProfileDraft = {
      ...DEFAULT_PROFILE_DRAFT,
      basics: { ...DEFAULT_PROFILE_DRAFT.basics, name: "Bob Minimalist" },
    };

    const preview = preparePreviewProfile(draft);
    expect(preview).not.toBeNull();
    expect(preview?.basics.name).toBe("Bob Minimalist");
  });

  it("omits partially invalid project from preview while keeping hero profile", () => {
    const draft: ProfileDraft = {
      ...DEFAULT_PROFILE_DRAFT,
      basics: { ...DEFAULT_PROFILE_DRAFT.basics, name: "Charlie" },
      projects: [
        { id: "p1", name: "", description: "No name project", repositoryUrl: "", liveUrl: "", technologies: [] },
      ],
    };

    const preview = preparePreviewProfile(draft);
    expect(preview).not.toBeNull();
    expect(preview?.basics.name).toBe("Charlie");
    expect(preview?.projects).toHaveLength(0);
  });
});
