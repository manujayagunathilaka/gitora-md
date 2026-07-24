"use client";

import * as React from "react";
import Link from "next/link";
import { getTemplate } from "@/templates/registry";
import { normalizeTemplateConfig } from "@/types/template";
import { GitHubMarkdownPreview } from "@/components/preview/github-markdown-preview";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Eye, Code, Monitor, Smartphone, ArrowRight, Info, AlertTriangle } from "lucide-react";
import type { SerializableTemplateDetailData } from "@/lib/template-detail-helpers";
import type { TemplateConfig } from "@/schemas/template-config-schema";

interface TemplateDetailPreviewProps {
  data: SerializableTemplateDetailData;
}

export function TemplateDetailPreview({ data }: TemplateDetailPreviewProps) {
  const [previewConfig, setPreviewConfig] = React.useState<TemplateConfig>(data.defaultConfig);
  const [viewMode, setViewMode] = React.useState<"rendered" | "source">("rendered");
  const [viewportWidth, setViewportWidth] = React.useState<"wide" | "narrow">("wide");
  const [generationError, setGenerationError] = React.useState<string | null>(null);

  // Sync previewConfig whenever the active template data changes
  React.useEffect(() => {
    setPreviewConfig(data.defaultConfig);
  }, [data.id, data.defaultConfig]);

  const template = getTemplate(data.id);

  const generatedMarkdown = React.useMemo(() => {
    if (!template) {
      setGenerationError("Template generator not found.");
      return "";
    }
    try {
      setGenerationError(null);
      const normalizedConfig = normalizeTemplateConfig(previewConfig, template);
      return template.generate(data.sampleProfile, normalizedConfig);
    } catch (err) {
      console.error("Template generation error on preview page:", err);
      setGenerationError("Failed to generate template preview output.");
      return "";
    }
  }, [template, data.sampleProfile, previewConfig]);

  const caps = data.capabilities;
  const showSkillsControl = caps.supportedSkillsStyles.length > 1;
  const showToolsControl = caps.supportedToolsStyles.length > 1;
  const showHeaderAlignControl = caps.supportedHeaderAlignments.length > 1;
  const hasCustomControls = showSkillsControl || showToolsControl || showHeaderAlignControl;

  const safeSkillsStyle = caps.supportedSkillsStyles.includes(previewConfig.skillsDisplayStyle)
    ? previewConfig.skillsDisplayStyle
    : data.defaultConfig.skillsDisplayStyle;

  const safeToolsStyle = caps.supportedToolsStyles.includes(previewConfig.toolsDisplayStyle)
    ? previewConfig.toolsDisplayStyle
    : data.defaultConfig.toolsDisplayStyle;

  const safeHeaderAlign = caps.supportedHeaderAlignments.includes(previewConfig.headerAlignment)
    ? previewConfig.headerAlignment
    : data.defaultConfig.headerAlignment;

  return (
    <div className="space-y-6">
      {/* Top CTA & Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-lg border bg-card shadow-sm">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold tracking-tight">Template Preview Actions</h2>
          <p className="text-xs text-muted-foreground">
            Inspect sample rendering below or start building your profile.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild size="default" className="font-semibold shadow-sm">
            <Link href={`/builder?template=${data.id}`}>
              Use This Template <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <p className="text-[11px] text-muted-foreground -mt-3">
        * Note: The builder opens with this template&apos;s default configuration.
      </p>

      {/* Temporary In-Memory Preview Configuration Panel */}
      {hasCustomControls && (
        <div className="p-4 rounded-lg border bg-card space-y-3 shadow-xs">
          <div className="flex items-center gap-2 border-b pb-2">
            <Info className="h-4 w-4 text-primary shrink-0" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Temporary Preview Customization (In-Memory Only)
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
            {showSkillsControl && (
              <div className="space-y-1.5 flex flex-col justify-end">
                <Label htmlFor="preview-skills-style" className="text-xs font-semibold text-foreground">
                  Skills Display Style
                </Label>
                <select
                  id="preview-skills-style"
                  value={safeSkillsStyle}
                  onChange={(e) =>
                    setPreviewConfig((prev) => ({
                      ...prev,
                      skillsDisplayStyle: e.target.value as "text" | "code-pills" | "badges" | "icons",
                    }))
                  }
                  className="w-full h-9 text-xs bg-muted/40 px-3 border rounded-md font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                >
                  {caps.supportedSkillsStyles.map((style) => (
                    <option key={style} value={style}>
                      {style === "code-pills"
                        ? "Code Pills"
                        : style === "badges"
                        ? "Shields.io Badges"
                        : style === "icons"
                        ? "Simple Icons CDN"
                        : "Text List"}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {showToolsControl && (
              <div className="space-y-1.5 flex flex-col justify-end">
                <Label htmlFor="preview-tools-style" className="text-xs font-semibold text-foreground">
                  Tools Display Style
                </Label>
                <select
                  id="preview-tools-style"
                  value={safeToolsStyle}
                  onChange={(e) =>
                    setPreviewConfig((prev) => ({
                      ...prev,
                      toolsDisplayStyle: e.target.value as "text" | "code-pills" | "badges" | "icons",
                    }))
                  }
                  className="w-full h-9 text-xs bg-muted/40 px-3 border rounded-md font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                >
                  {caps.supportedToolsStyles.map((style) => (
                    <option key={style} value={style}>
                      {style === "code-pills"
                        ? "Code Pills"
                        : style === "badges"
                        ? "Shields.io Badges"
                        : style === "icons"
                        ? "Simple Icons CDN"
                        : "Text List"}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {showHeaderAlignControl && (
              <div className="space-y-1.5 flex flex-col justify-end">
                <Label htmlFor="preview-header-align" className="text-xs font-semibold text-foreground">
                  Header Alignment
                </Label>
                <select
                  id="preview-header-align"
                  value={safeHeaderAlign}
                  onChange={(e) =>
                    setPreviewConfig((prev) => ({
                      ...prev,
                      headerAlignment: e.target.value as "left" | "center",
                    }))
                  }
                  className="w-full h-9 text-xs bg-muted/40 px-3 border rounded-md font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                >
                  {caps.supportedHeaderAlignments.map((align) => (
                    <option key={align} value={align}>
                      {align === "center" ? "Centered" : "Left Aligned"}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Preview Viewport & View Mode Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
        {/* Rendered vs Source Mode Tabs */}
        <div className="flex items-center gap-1 rounded-md bg-muted p-1" role="tablist" aria-label="Preview Display Mode">
          <Button
            type="button"
            role="tab"
            aria-selected={viewMode === "rendered"}
            aria-controls="preview-rendered-panel"
            variant={viewMode === "rendered" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setViewMode("rendered")}
            className="h-8 text-xs font-medium"
          >
            <Eye className="h-3.5 w-3.5 mr-1.5" /> Rendered
          </Button>
          <Button
            type="button"
            role="tab"
            aria-selected={viewMode === "source"}
            aria-controls="preview-source-panel"
            variant={viewMode === "source" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setViewMode("source")}
            className="h-8 text-xs font-medium"
          >
            <Code className="h-3.5 w-3.5 mr-1.5" /> Source
          </Button>
        </div>

        {/* Viewport Width Controls */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground font-medium hidden sm:inline">Width Simulation:</span>
          <div className="flex items-center gap-1 rounded-md bg-muted p-1" role="radiogroup" aria-label="Width Simulation">
            <Button
              type="button"
              role="radio"
              aria-checked={viewportWidth === "wide"}
              variant={viewportWidth === "wide" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setViewportWidth("wide")}
              className="h-8 text-xs font-medium"
              aria-label="Wide Preview Mode"
            >
              <Monitor className="h-3.5 w-3.5 mr-1" /> Wide Preview
            </Button>
            <Button
              type="button"
              role="radio"
              aria-checked={viewportWidth === "narrow"}
              variant={viewportWidth === "narrow" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setViewportWidth("narrow")}
              className="h-8 text-xs font-medium"
              aria-label="Narrow Preview Mode"
            >
              <Smartphone className="h-3.5 w-3.5 mr-1" /> Narrow Preview
            </Button>
          </div>
        </div>
      </div>

      {/* Main Preview Container */}
      <div className="flex justify-center transition-all duration-200">
        <div
          className={`w-full transition-all duration-200 ${
            viewportWidth === "narrow" ? "max-w-sm border rounded-lg p-3 shadow-inner bg-card" : "max-w-4xl"
          }`}
        >
          {generationError ? (
            <div className="p-6 border rounded-lg bg-destructive/10 text-destructive text-sm flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <span>{generationError}</span>
            </div>
          ) : viewMode === "rendered" ? (
            <div id="preview-rendered-panel" role="tabpanel" aria-label="GitHub-style Rendered README Preview" className="p-6 border rounded-lg bg-card shadow-sm">
              <div className="text-[11px] text-muted-foreground mb-4 pb-2 border-b flex items-center justify-between">
                <span>GitHub-style preview (Sample Data)</span>
                <span className="font-mono text-[10px]">{viewportWidth === "narrow" ? "Narrow Readability Mode" : "Wide Mode"}</span>
              </div>
              <GitHubMarkdownPreview content={generatedMarkdown} />
            </div>
          ) : (
            <div id="preview-source-panel" role="tabpanel" aria-label="Sample Template Markdown Source" className="space-y-2">
              <div className="text-[11px] text-muted-foreground flex items-center justify-between">
                <span>Sample Template Source (Read-Only Output)</span>
                <span className="font-mono text-[10px]">Markdown format</span>
              </div>
              <textarea
                readOnly
                value={generatedMarkdown}
                className="w-full h-[500px] font-mono text-xs p-4 rounded-lg border bg-muted/40 resize-none focus:outline-none"
                aria-label="Sample Template Markdown Source Output"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
