"use client";

import * as React from "react";
import { UseFormReturn } from "react-hook-form";
import { ProfileDraft } from "@/schemas/draft-schema";
import { getTemplate } from "@/templates/registry";
import { BuilderStepNav, StepStatus } from "@/components/builder/builder-step-nav";
import { ProfileSection } from "@/components/builder/profile-section";
import { SkillsToolsSection } from "@/components/builder/skills-tools-section";
import { ProjectsSection } from "@/components/builder/projects-section";
import { SocialSection } from "@/components/builder/social-section";
import { SectionReorderControls } from "@/components/builder/section-reorder-controls";
import { TemplateSelector } from "@/components/builder/template-selector";
import { StepSummary } from "@/components/builder/step-summary";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

interface BuilderFormProps {
  form: UseFormReturn<ProfileDraft>;
  selectedTemplateId: string;
  onSelectTemplate: (templateId: string) => void;
  activeStepId: string;
  onStepChange: (stepId: string) => void;
  stepErrorCounts: Record<string, number>;
  stepStatuses: Record<string, StepStatus>;
  isExportable: boolean;
}

export function BuilderForm({
  form,
  selectedTemplateId,
  onSelectTemplate,
  activeStepId,
  onStepChange,
  stepErrorCounts,
  stepStatuses,
  isExportable,
}: BuilderFormProps) {
  const template = getTemplate(selectedTemplateId);

  return (
    <div className="space-y-6">
      {/* 7-Step Progressive Navigation */}
      <BuilderStepNav
        currentStepId={activeStepId}
        onSelectStep={onStepChange}
        stepStatuses={stepStatuses}
        stepErrorCounts={stepErrorCounts}
      />

      {/* Step Form Content Container */}
      <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
        {activeStepId === "template" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">Step 1 — Choose Template</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Select a GitHub Profile README template layout. Profile data will be preserved across template switches.
              </p>
            </div>

            <TemplateSelector
              selectedTemplateId={selectedTemplateId}
              onSelectTemplate={onSelectTemplate}
            />

            {template && (
              <div className="p-4 rounded-lg border bg-card space-y-2 text-xs shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">{template.name} Capabilities</span>
                  <Link
                    href={`/templates/${template.id}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 font-medium text-accent-fg hover:underline"
                  >
                    Full Preview Page <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>
                <p className="text-muted-foreground text-[11px]">{template.description}</p>
              </div>
            )}
          </div>
        )}

        {activeStepId === "profile" && <ProfileSection form={form} />}

        {activeStepId === "tech-stack" && (
          <SkillsToolsSection form={form} capabilities={template?.capabilities} />
        )}

        {activeStepId === "projects" && <ProjectsSection form={form} />}

        {activeStepId === "social" && <SocialSection form={form} />}

        {activeStepId === "layout" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">Step 6 — README Layout & Ordering</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Customize section visibility and reorder sections for your generated README.
              </p>
            </div>

            <SectionReorderControls form={form} />
          </div>
        )}

        {activeStepId === "preview-export" && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">Step 7 — Preview & Export</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Inspect your generated GitHub Profile README preview, copy Markdown source, or download README.md.
              </p>
            </div>

            <StepSummary
              form={form}
              selectedTemplateId={selectedTemplateId}
              isExportable={isExportable}
            />
          </div>
        )}
      </form>
    </div>
  );
}
