"use client";

import * as React from "react";
import { UseFormReturn } from "react-hook-form";
import { ProfileDraft } from "@/schemas/draft-schema";
import { ReadmeSectionId, ALL_SECTION_IDS } from "@/types/domain-constants";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { ArrowUp, ArrowDown } from "lucide-react";

interface SectionReorderControlsProps {
  form: UseFormReturn<ProfileDraft>;
}

const SECTION_LABELS: Record<ReadmeSectionId, string> = {
  hero: "Header & Title",
  about: "About Me",
  current: "Current Focus",
  skills: "Skills & Languages",
  tools: "Tools & Environment",
  projects: "Featured Projects",
  githubStats: "GitHub Stats (Deferred)",
  contact: "Contact & Links",
};

export function SectionReorderControls({ form }: SectionReorderControlsProps) {
  const { watch, setValue } = form;
  const enabledSections = watch("preferences.enabledSections") || [];
  const rawSectionOrder = watch("preferences.sectionOrder") || [];
  const [announceMessage, setAnnounceMessage] = React.useState("");

  // Ensure stable section order with all valid section IDs
  const sectionOrder = React.useMemo(() => {
    const valid = rawSectionOrder.filter((id) => ALL_SECTION_IDS.includes(id));
    const missing = ALL_SECTION_IDS.filter((id) => !valid.includes(id));
    return [...valid, ...missing];
  }, [rawSectionOrder]);

  const handleToggleSection = (sectionId: ReadmeSectionId, checked: boolean) => {
    const currentEnabled = new Set(enabledSections);
    if (checked) {
      currentEnabled.add(sectionId);
    } else {
      currentEnabled.delete(sectionId);
    }
    const updated = ALL_SECTION_IDS.filter((id) => currentEnabled.has(id));
    setValue("preferences.enabledSections", updated, { shouldDirty: true });
  };

  const handleMoveUp = (index: number) => {
    if (index <= 0) return;
    const updated = [...sectionOrder];
    const temp = updated[index - 1];
    updated[index - 1] = updated[index];
    updated[index] = temp;

    setValue("preferences.sectionOrder", updated, { shouldDirty: true });
    const name = SECTION_LABELS[updated[index - 1]] || updated[index - 1];
    setAnnounceMessage(`${name} section moved to position ${index} of ${updated.length}`);
  };

  const handleMoveDown = (index: number) => {
    if (index >= sectionOrder.length - 1) return;
    const updated = [...sectionOrder];
    const temp = updated[index + 1];
    updated[index + 1] = updated[index];
    updated[index] = temp;

    setValue("preferences.sectionOrder", updated, { shouldDirty: true });
    const name = SECTION_LABELS[updated[index + 1]] || updated[index + 1];
    setAnnounceMessage(`${name} section moved to position ${index + 2} of ${updated.length}`);
  };

  return (
    <div className="space-y-4">
      {/* Live Region for Screen Reader Movement Announcements */}
      <div className="sr-only" aria-live="polite" role="status">
        {announceMessage}
      </div>

      <div className="space-y-1">
        <h4 className="text-sm font-semibold">Section Order & Visibility</h4>
        <p className="text-xs text-muted-foreground">
          Toggle section visibility and use Move Up / Move Down buttons to reorder your README sections.
        </p>
      </div>

      <div className="space-y-2 rounded-lg border bg-card p-3 shadow-xs">
        {sectionOrder.map((sectionId, index) => {
          const isEnabled = enabledSections.includes(sectionId);
          const label = SECTION_LABELS[sectionId] || sectionId;
          const isFirst = index === 0;
          const isLast = index === sectionOrder.length - 1;

          return (
            <div
              key={sectionId}
              className={`flex items-center justify-between gap-3 p-2.5 rounded-md border text-xs transition-colors ${
                isEnabled ? "bg-background border-border" : "bg-muted/40 border-transparent text-muted-foreground"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Checkbox
                  id={`section-toggle-${sectionId}`}
                  checked={isEnabled}
                  onCheckedChange={(checked) => handleToggleSection(sectionId, Boolean(checked))}
                  aria-label={`Enable ${label} section`}
                />
                <label
                  htmlFor={`section-toggle-${sectionId}`}
                  className="font-medium text-xs truncate cursor-pointer select-none"
                >
                  {label}
                </label>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleMoveUp(index)}
                  disabled={isFirst}
                  aria-label={`Move ${label} section up`}
                  className="h-7 w-7 p-0"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleMoveDown(index)}
                  disabled={isLast}
                  aria-label={`Move ${label} section down`}
                  className="h-7 w-7 p-0"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
