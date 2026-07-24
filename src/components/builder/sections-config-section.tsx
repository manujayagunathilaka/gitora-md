"use client";

import * as React from "react";
import { UseFormReturn } from "react-hook-form";
import { ProfileDraft } from "@/schemas/draft-schema";
import { ALL_SECTION_IDS, ReadmeSectionId } from "@/types/domain-constants";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface SectionsConfigSectionProps {
  form: UseFormReturn<ProfileDraft>;
}

const SECTION_LABELS: Record<ReadmeSectionId, string> = {
  hero: "Header / Hero Section",
  about: "About Me & Summary",
  current: "Current Work & Focus",
  skills: "Skills & Technologies",
  tools: "Tools & Environment",
  projects: "Featured Projects",
  githubStats: "GitHub Stats Cards (Deferred)",
  contact: "Social & Contact Links",
};

export function SectionsConfigSection({ form }: SectionsConfigSectionProps) {
  const { watch, setValue } = form;
  const enabledSections = watch("preferences.enabledSections") || [];

  // Exclude githubStats from active MVP toggle controls
  const activeSections = ALL_SECTION_IDS.filter((id) => id !== "githubStats");

  const handleToggleSection = (sectionId: ReadmeSectionId, isChecked: boolean) => {
    let updated: ReadmeSectionId[];
    if (isChecked) {
      updated = [...enabledSections, sectionId];
    } else {
      updated = enabledSections.filter((id) => id !== sectionId);
    }
    setValue("preferences.enabledSections", updated, { shouldDirty: true });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">README Sections</h3>
        <p className="text-sm text-muted-foreground">
          Choose which sections to include in your generated GitHub Profile README.
        </p>
      </div>

      <div className="space-y-3">
        {activeSections.map((sectionId) => {
          const isEnabled = enabledSections.includes(sectionId);
          return (
            <div
              key={sectionId}
              className="flex items-center justify-between rounded-lg border p-3 bg-card"
            >
              <div className="flex items-center space-x-3">
                <Checkbox
                  id={`section-toggle-${sectionId}`}
                  checked={isEnabled}
                  onCheckedChange={(checked) =>
                    handleToggleSection(sectionId, !!checked)
                  }
                />
                <Label
                  htmlFor={`section-toggle-${sectionId}`}
                  className="text-sm font-medium cursor-pointer"
                >
                  {SECTION_LABELS[sectionId]}
                </Label>
              </div>
              <span className="text-xs text-muted-foreground font-mono">
                {isEnabled ? "Enabled" : "Disabled"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
