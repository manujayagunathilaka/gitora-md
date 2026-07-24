import { describe, it, expect, beforeEach } from "vitest";
import {
  LOCAL_STORAGE_DRAFT_KEY,
  loadStoredDraft,
  saveStoredDraft,
  clearStoredDraft,
  migrateDraftPayload,
} from "./local-draft";
import { DEFAULT_PROFILE_DRAFT } from "@/schemas/draft-schema";

describe("local-draft persistence & migration manager", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns default draft container when localStorage is empty", () => {
    const loaded = loadStoredDraft();
    expect(loaded.profileDraft).toEqual(DEFAULT_PROFILE_DRAFT);
    expect(loaded.selectedTemplateId).toBe("minimal");
  });

  it("saves and loads draft data accurately", () => {
    const customDraft = {
      ...DEFAULT_PROFILE_DRAFT,
      basics: { ...DEFAULT_PROFILE_DRAFT.basics, name: "Alice Developer" },
    };

    saveStoredDraft(customDraft, "modern");

    const loaded = loadStoredDraft();
    expect(loaded.profileDraft.basics.name).toBe("Alice Developer");
    expect(loaded.selectedTemplateId).toBe("modern");
  });

  it("migrates Version 1 draft to Version 2 while preserving user profile fields", () => {
    const v1DraftPayload = {
      version: 1,
      selectedTemplateId: "modern",
      profileDraft: {
        basics: { name: "V1 User", headline: "V1 Lead", location: "NYC", avatarUrl: "" },
        about: { bio: "V1 bio summary" },
        selectedTechIds: ["typescript", "invalid_tech_id"],
      },
    };

    const migrated = migrateDraftPayload(v1DraftPayload);
    expect(migrated.version).toBe(2);
    expect(migrated.selectedTemplateId).toBe("modern");
    expect(migrated.profileDraft.basics.name).toBe("V1 User");
    expect(migrated.profileDraft.about.bio).toBe("V1 bio summary");

    // Invalid tech ID removed, valid preserved
    expect(migrated.profileDraft.selectedTechIds).toEqual(["typescript"]);

    // Default templateConfig injected
    expect(migrated.profileDraft.templateConfig).toBeDefined();
    expect(migrated.profileDraft.templateConfig.skillsDisplayStyle).toBe("code-pills");
  });

  it("recovers safely from corrupt JSON in localStorage", () => {
    localStorage.setItem(LOCAL_STORAGE_DRAFT_KEY, "{ corrupt_json: ");

    const loaded = loadStoredDraft();
    expect(loaded.profileDraft).toEqual(DEFAULT_PROFILE_DRAFT);
  });

  it("clears stored draft cleanly", () => {
    saveStoredDraft(DEFAULT_PROFILE_DRAFT, "minimal");
    expect(localStorage.getItem(LOCAL_STORAGE_DRAFT_KEY)).not.toBeNull();

    clearStoredDraft();
    expect(localStorage.getItem(LOCAL_STORAGE_DRAFT_KEY)).toBeNull();
  });
});
