"use client";

import * as React from "react";
import { UseFormReturn } from "react-hook-form";
import { ProfileDraft } from "@/schemas/draft-schema";
import { getTemplate } from "@/templates/registry";
import { Info, CheckCircle2, AlertTriangle } from "lucide-react";

interface StepSummaryProps {
  form: UseFormReturn<ProfileDraft>;
  selectedTemplateId: string;
  isExportable: boolean;
}

export function StepSummary({ form, selectedTemplateId, isExportable }: StepSummaryProps) {
  const { watch } = form;
  const templateConfig = watch("templateConfig");
  const enabledSections = watch("preferences.enabledSections") || [];
  const template = getTemplate(selectedTemplateId);

  const isBadgeActive =
    templateConfig?.skillsDisplayStyle === "badges" || templateConfig?.toolsDisplayStyle === "badges";

  return (
    <div className="p-4 rounded-lg border bg-card space-y-3 shadow-xs">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Configuration Summary
        </h4>
        {isExportable ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" /> Ready for Export
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-600 dark:text-amber-400">
            <AlertTriangle className="h-3.5 w-3.5" /> Needs Attention
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-2.5 rounded-md bg-muted/40 border">
          <span className="text-[10px] text-muted-foreground uppercase font-semibold">Active Template</span>
          <p className="font-semibold text-foreground mt-0.5">{template?.name || selectedTemplateId}</p>
        </div>

        <div className="p-2.5 rounded-md bg-muted/40 border">
          <span className="text-[10px] text-muted-foreground uppercase font-semibold">Enabled Sections</span>
          <p className="font-semibold text-foreground mt-0.5">{enabledSections.length} Sections Active</p>
        </div>

        <div className="p-2.5 rounded-md bg-muted/40 border">
          <span className="text-[10px] text-muted-foreground uppercase font-semibold">Tech Display Style</span>
          <p className="font-semibold text-foreground mt-0.5 capitalize">
            {templateConfig?.skillsDisplayStyle || "code-pills"}
          </p>
        </div>
      </div>

      {isBadgeActive && (
        <div className="flex items-center gap-2 p-2 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs">
          <Info className="h-4 w-4 shrink-0" />
          <span>Loads remote Shields.io badge images in the exported Markdown.</span>
        </div>
      )}
    </div>
  );
}
