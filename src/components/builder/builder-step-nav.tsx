"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BuilderStep {
  id: string;
  number: number;
  label: string;
  shortLabel: string;
  description: string;
}

export const BUILDER_STEPS: BuilderStep[] = [
  { id: "template", number: 1, label: "Template", shortLabel: "Template", description: "Choose layout & visual theme" },
  { id: "profile", number: 2, label: "Profile", shortLabel: "Profile", description: "Developer bio & details" },
  { id: "tech-stack", number: 3, label: "Tech Stack", shortLabel: "Tech Stack", description: "Languages, tools & display styles" },
  { id: "projects", number: 4, label: "Projects", shortLabel: "Projects", description: "Featured portfolio projects" },
  { id: "social", number: 5, label: "Social", shortLabel: "Social", description: "Contact & social links" },
  { id: "layout", number: 6, label: "Layout", shortLabel: "Layout", description: "Section ordering & toggles" },
  { id: "preview-export", number: 7, label: "Preview & Export", shortLabel: "Preview", description: "Full README preview & download" },
];

export type StepStatus = "current" | "attention" | "visited" | "unvisited";

interface BuilderStepNavProps {
  currentStepId: string;
  onSelectStep: (stepId: string) => void;
  stepStatuses: Record<string, StepStatus>;
  stepErrorCounts: Record<string, number>;
}

export function BuilderStepNav({
  currentStepId,
  onSelectStep,
  stepStatuses,
  stepErrorCounts,
}: BuilderStepNavProps) {
  const currentStepIndex = BUILDER_STEPS.findIndex((s) => s.id === currentStepId);

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      onSelectStep(BUILDER_STEPS[currentStepIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (currentStepIndex < BUILDER_STEPS.length - 1) {
      onSelectStep(BUILDER_STEPS[currentStepIndex + 1].id);
    }
  };

  return (
    <nav aria-label="Builder Step Pipeline" className="space-y-4">
      {/* Desktop & Tablet Step Chips Bar (>= 640px) */}
      <ol role="list" className="hidden sm:flex flex-wrap items-center gap-1.5 p-1.5 bg-muted rounded-lg border">
        {BUILDER_STEPS.map((step) => {
          const isCurrent = step.id === currentStepId;
          const status = stepStatuses[step.id] || "unvisited";
          const errorCount = stepErrorCounts[step.id] || 0;
          const hasError = errorCount > 0 || status === "attention";

          return (
            <li key={step.id} className="flex-1 min-w-[110px]">
              <button
                type="button"
                onClick={() => onSelectStep(step.id)}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={
                  hasError
                    ? `Step ${step.number}: ${step.label}, ${errorCount} ${errorCount > 1 ? "items need" : "item needs"} attention`
                    : `Step ${step.number}: ${step.label}`
                }
                className={cn(
                  "w-full flex items-center justify-between gap-1 px-2.5 py-2 rounded-md text-xs font-medium transition-all text-left border focus:outline-none focus:ring-1 focus:ring-ring",
                  isCurrent
                    ? "bg-background text-foreground shadow-xs border-accent-emphasis/40 font-semibold"
                    : "bg-transparent text-muted-foreground hover:bg-background/50 hover:text-foreground border-transparent",
                  hasError && !isCurrent && "text-destructive border-destructive/30 bg-destructive/5"
                )}
              >
                <div className="flex items-center gap-1.5 truncate">
                  <span
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                      isCurrent
                        ? "bg-accent-emphasis text-accent-on-emphasis"
                        : hasError
                        ? "bg-destructive text-destructive-foreground"
                        : "bg-muted-foreground/20 text-muted-foreground"
                    )}
                  >
                    {step.number}
                  </span>
                  <span className="truncate">{step.shortLabel}</span>
                </div>

                {hasError && (
                  <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground px-1 shrink-0">
                    {errorCount > 0 ? errorCount : "!"}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>

      {/* Mobile Compact Step Switcher (< 640px) */}
      <div className="flex sm:hidden flex-col gap-2 p-3 rounded-lg border bg-muted/40">
        <div className="flex items-center justify-between">
          <Label htmlFor="mobile-step-select" className="text-xs font-semibold">
            Step {currentStepIndex + 1} of 7: {BUILDER_STEPS[currentStepIndex].label}
          </Label>
          <span className="text-[11px] text-muted-foreground">
            {BUILDER_STEPS[currentStepIndex].description}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <select
            id="mobile-step-select"
            value={currentStepId}
            onChange={(e) => onSelectStep(e.target.value)}
            className="flex-1 h-9 text-xs bg-card px-2.5 border rounded-md font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            aria-label="Select Builder Step"
          >
            {BUILDER_STEPS.map((step) => {
              const errorCount = stepErrorCounts[step.id] || 0;
              return (
                <option key={step.id} value={step.id}>
                  Step {step.number}: {step.label} {errorCount > 0 ? `(${errorCount} issue${errorCount > 1 ? "s" : ""})` : ""}
                </option>
              );
            })}
          </select>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handlePrev}
            disabled={currentStepIndex === 0}
            aria-label="Previous Step"
            className="h-9 w-9 p-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleNext}
            disabled={currentStepIndex === BUILDER_STEPS.length - 1}
            aria-label="Next Step"
            className="h-9 w-9 p-0"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </nav>
  );
}

function Label({ htmlFor, className, children }: { htmlFor: string; className?: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className={className}>
      {children}
    </label>
  );
}
