"use client";

import * as React from "react";
import { getAllTemplates } from "@/templates/registry";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { TemplateMiniPreview } from "@/components/templates/template-mini-preview";

interface TemplateSelectorProps {
  selectedTemplateId: string;
  onSelectTemplate: (templateId: string) => void;
}

export function TemplateSelector({
  selectedTemplateId,
  onSelectTemplate,
}: TemplateSelectorProps) {
  const templates = getAllTemplates();

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-medium">Template Design</h3>
        <p className="text-sm text-muted-foreground">
          Select a template style for your generated README. Profile data is preserved when switching.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((template) => {
          const isSelected = selectedTemplateId === template.id;
          return (
            <button
              key={template.id}
              type="button"
              onClick={() => onSelectTemplate(template.id)}
              className={cn(
                "flex flex-col justify-between rounded-lg border p-4 text-left transition-all hover:border-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                isSelected
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "bg-card"
              )}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">{template.name}</span>
                  {isSelected && <Check className="h-4 w-4 text-primary" />}
                </div>

                {/* Reusable Shared Mini-Preview Architecture */}
                <TemplateMiniPreview templateId={template.id} />

                <p className="text-xs text-muted-foreground line-clamp-2">
                  {template.description}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between text-[10px] uppercase font-mono tracking-wider text-muted-foreground">
                <span>{template.category}</span>
                {template.featured && (
                  <span className="text-primary font-semibold">Featured</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
