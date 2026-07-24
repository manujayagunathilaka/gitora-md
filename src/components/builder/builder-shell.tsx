"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import {
  DEFAULT_PROFILE_DRAFT,
  ProfileDraft,
} from "@/schemas/draft-schema";
import { profileDataSchema } from "@/schemas/profile-schema";
import { getTemplate, DEFAULT_TEMPLATE_ID } from "@/templates/registry";
import { normalizeTemplateConfig } from "@/types/template";
import {
  loadStoredDraft,
  saveStoredDraft,
  clearStoredDraft,
} from "@/lib/local-draft";
import {
  prepareExportInput,
  preparePreviewProfile,
  isPartiallyInvalidProject,
  isPartiallyInvalidSocialLink,
  isBlankProject,
  isBlankSocialLink,
} from "@/lib/profile-normalization";
import { BuilderForm } from "@/components/builder/builder-form";
import { PreviewPanel } from "@/components/preview/preview-panel";
import { StepStatus } from "@/components/builder/builder-step-nav";

interface BuilderShellProps {
  initialTemplateId?: string;
}

export function BuilderShell({ initialTemplateId }: BuilderShellProps) {
  const [isRestoringDraft, setIsRestoringDraft] = React.useState(true);
  const [selectedTemplateId, setSelectedTemplateId] = React.useState<string>(DEFAULT_TEMPLATE_ID);
  const [activeStepId, setActiveStepId] = React.useState<string>("template");
  const [visitedStepIds, setVisitedStepIds] = React.useState<Set<string>>(new Set(["template"]));
  const [viewMode, setViewMode] = React.useState<"rendered" | "source">("rendered");

  const form = useForm<ProfileDraft>({
    defaultValues: DEFAULT_PROFILE_DRAFT,
    mode: "onBlur",
  });

  const { reset, watch, setValue, formState: { errors } } = form;
  const formValues = watch();

  // Mount Draft Restoration with deterministic template precedence & safe normalization
  React.useEffect(() => {
    const restored = loadStoredDraft();
    reset(restored.profileDraft);

    let targetTemplateId = DEFAULT_TEMPLATE_ID;
    if (initialTemplateId && getTemplate(initialTemplateId)) {
      targetTemplateId = initialTemplateId;
    } else if (restored.selectedTemplateId && getTemplate(restored.selectedTemplateId)) {
      targetTemplateId = restored.selectedTemplateId;
    }

    setSelectedTemplateId(targetTemplateId);

    const targetTemplate = getTemplate(targetTemplateId);
    if (targetTemplate) {
      const normalizedConfig = normalizeTemplateConfig(restored.profileDraft.templateConfig, targetTemplate);
      setValue("templateConfig", normalizedConfig);
    }

    setIsRestoringDraft(false);
  }, [reset, setValue, initialTemplateId]);

  // Debounced Auto-Save to localStorage (activates only after restoration finishes)
  React.useEffect(() => {
    if (isRestoringDraft) return;

    const timer = setTimeout(() => {
      saveStoredDraft(formValues, selectedTemplateId);
    }, 500);

    return () => clearTimeout(timer);
  }, [formValues, selectedTemplateId, isRestoringDraft]);

  const currentTemplate = getTemplate(selectedTemplateId) || getTemplate(DEFAULT_TEMPLATE_ID)!;

  const handleSelectTemplate = (templateId: string) => {
    setSelectedTemplateId(templateId);
    const newTemplate = getTemplate(templateId);
    if (newTemplate) {
      const currentConfig = form.getValues("templateConfig");
      const normalized = normalizeTemplateConfig(currentConfig, newTemplate);
      form.setValue("templateConfig", normalized, { shouldDirty: true });
    }
  };

  // Strict Export Validation & Export Markdown
  const preparedExportInput = React.useMemo(() => {
    return prepareExportInput(formValues);
  }, [formValues]);

  const exportValidationResult = React.useMemo(() => {
    return profileDataSchema.safeParse(preparedExportInput);
  }, [preparedExportInput]);

  const isExportable = exportValidationResult.success;

  const exportMarkdown = React.useMemo(() => {
    if (exportValidationResult.success) {
      return currentTemplate.generate(exportValidationResult.data, formValues.templateConfig);
    }
    return "";
  }, [exportValidationResult, currentTemplate, formValues.templateConfig]);

  // Safe Preview Markdown Generation
  const previewProfile = React.useMemo(() => {
    return preparePreviewProfile(formValues);
  }, [formValues]);

  const previewMarkdown = React.useMemo(() => {
    if (previewProfile) {
      return currentTemplate.generate(previewProfile, formValues.templateConfig);
    }
    return "";
  }, [previewProfile, currentTemplate, formValues.templateConfig]);

  // Compute Centralized Step Error Counts
  const stepErrorCounts = React.useMemo(() => {
    const counts: Record<string, number> = {
      template: 0,
      profile: 0,
      "tech-stack": 0,
      projects: 0,
      social: 0,
      layout: 0,
      "preview-export": 0,
    };

    // Profile errors
    if (errors.basics?.name || !formValues.basics?.name?.trim()) {
      counts.profile += 1;
    }
    if (errors.about) {
      counts.profile += 1;
    }

    // Projects errors
    const projects = formValues.projects || [];
    const invalidProjects = projects.filter((p) => !isBlankProject(p) && isPartiallyInvalidProject(p));
    counts.projects += invalidProjects.length;

    // Social errors
    const socialLinks = formValues.socialLinks || [];
    const invalidSocial = socialLinks.filter((s) => !isBlankSocialLink(s) && isPartiallyInvalidSocialLink(s));
    counts.social += invalidSocial.length;

    // Global export error count on preview-export step if name missing
    if (!isExportable) {
      counts["preview-export"] = 1;
    }

    return counts;
  }, [errors, formValues, isExportable]);

  // Derive Step Statuses
  const stepStatuses = React.useMemo(() => {
    const statuses: Record<string, StepStatus> = {};
    const stepIds = ["template", "profile", "tech-stack", "projects", "social", "layout", "preview-export"];

    for (const stepId of stepIds) {
      if (stepId === activeStepId) {
        statuses[stepId] = "current";
      } else if ((stepErrorCounts[stepId] || 0) > 0) {
        statuses[stepId] = "attention";
      } else if (visitedStepIds.has(stepId)) {
        statuses[stepId] = "visited";
      } else {
        statuses[stepId] = "unvisited";
      }
    }

    return statuses;
  }, [activeStepId, stepErrorCounts, visitedStepIds]);

  const handleStepChange = (stepId: string) => {
    setActiveStepId(stepId);
    setVisitedStepIds((prev) => new Set([...prev, stepId]));
  };

  const handleReset = () => {
    clearStoredDraft();
    reset(DEFAULT_PROFILE_DRAFT);
    setSelectedTemplateId(DEFAULT_TEMPLATE_ID);
    setActiveStepId("template");
    setVisitedStepIds(new Set(["template"]));
  };

  const firstErrorSection = React.useMemo(() => {
    if (stepErrorCounts.profile > 0) return "profile";
    if (stepErrorCounts.projects > 0) return "projects";
    if (stepErrorCounts.social > 0) return "social";
    return undefined;
  }, [stepErrorCounts]);

  const totalInvalidItems = React.useMemo(() => {
    return Object.values(stepErrorCounts).reduce((a, b) => a + b, 0);
  }, [stepErrorCounts]);

  if (isRestoringDraft) {
    return (
      <div className="container mx-auto px-4 py-16 text-center text-muted-foreground">
        Loading builder...
      </div>
    );
  }

  const isPreviewExportStep = activeStepId === "preview-export";

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Page Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">README Builder</h1>
          <p className="text-sm text-muted-foreground">
            Follow the 7-step builder pipeline to customize and export your GitHub Profile README.
          </p>
        </div>
      </div>

      {/* Main Builder Grid / Full Step 7 Layout */}
      {isPreviewExportStep ? (
        <div className="space-y-6">
          <BuilderForm
            form={form}
            selectedTemplateId={selectedTemplateId}
            onSelectTemplate={handleSelectTemplate}
            activeStepId={activeStepId}
            onStepChange={handleStepChange}
            stepErrorCounts={stepErrorCounts}
            stepStatuses={stepStatuses}
            isExportable={isExportable}
          />

          <PreviewPanel
            previewMarkdown={previewMarkdown}
            exportMarkdown={exportMarkdown}
            isExportable={isExportable}
            totalInvalidItems={totalInvalidItems}
            firstErrorSection={firstErrorSection}
            onNavigateToSection={handleStepChange}
            selectedTemplateId={selectedTemplateId}
            onSelectTemplate={handleSelectTemplate}
            onReset={handleReset}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Form Column */}
          <div className="space-y-6">
            <BuilderForm
              form={form}
              selectedTemplateId={selectedTemplateId}
              onSelectTemplate={handleSelectTemplate}
              activeStepId={activeStepId}
              onStepChange={handleStepChange}
              stepErrorCounts={stepErrorCounts}
              stepStatuses={stepStatuses}
              isExportable={isExportable}
            />
          </div>

          {/* Sticky Live Preview Column */}
          <div className="lg:sticky lg:top-20 space-y-6">
            <PreviewPanel
              previewMarkdown={previewMarkdown}
              exportMarkdown={exportMarkdown}
              isExportable={isExportable}
              totalInvalidItems={totalInvalidItems}
              firstErrorSection={firstErrorSection}
              onNavigateToSection={handleStepChange}
              selectedTemplateId={selectedTemplateId}
              onSelectTemplate={handleSelectTemplate}
              onReset={handleReset}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />
          </div>
        </div>
      )}
    </div>
  );
}
