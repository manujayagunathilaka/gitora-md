"use client";

import * as React from "react";
import { UseFormReturn } from "react-hook-form";
import { ProfileDraft } from "@/schemas/draft-schema";
import { TechnologySelector } from "@/components/builder/technology-selector";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Info, CheckCircle2 } from "lucide-react";
import type { TemplateCapabilities } from "@/types/template";
import type { TechnologyPresentation } from "@/lib/icon-providers";
import { getValidatedGitoraAssetBaseUrl, SKILL_ICONS_HOST, SHIELDS_HOST } from "@/data/icon-constants";

interface SkillsToolsSectionProps {
  form: UseFormReturn<ProfileDraft>;
  capabilities?: TemplateCapabilities;
}

export function SkillsToolsSection({ form, capabilities }: SkillsToolsSectionProps) {
  const { watch, setValue } = form;
  const skills = watch("skills") || [];
  const tools = watch("tools") || [];
  const templateConfig = watch("templateConfig");

  const gitoraBaseUrl = getValidatedGitoraAssetBaseUrl();
  const supportedPresentations: TechnologyPresentation[] = capabilities?.supportedPresentations || [
    "text",
    "code-pills",
    "gitora-icons",
    "skill-icons",
    "shields",
  ];

  const currentPresentation: TechnologyPresentation =
    templateConfig?.technologyPresentation || "code-pills";

  const totalSelectedCount = skills.length + tools.length;

  const handleSelectSkill = (id: string) => {
    if (!skills.includes(id)) {
      setValue("skills", [...skills, id], { shouldDirty: true });
    }
  };

  const handleRemoveSkill = (id: string) => {
    setValue(
      "skills",
      skills.filter((s) => s !== id),
      { shouldDirty: true }
    );
  };

  const handleSelectTool = (id: string) => {
    if (!tools.includes(id)) {
      setValue("tools", [...tools, id], { shouldDirty: true });
    }
  };

  const handleRemoveTool = (id: string) => {
    setValue(
      "tools",
      tools.filter((t) => t !== id),
      { shouldDirty: true }
    );
  };

  const handlePresentationChange = (val: TechnologyPresentation) => {
    setValue("templateConfig.technologyPresentation", val, { shouldDirty: true });
    if (val === "gitora-icons") {
      setValue("templateConfig.externalAssets", "gitora-icons", { shouldDirty: true });
    } else if (val === "skill-icons") {
      setValue("templateConfig.externalAssets", "skill-icons", { shouldDirty: true });
    } else if (val === "shields") {
      setValue("templateConfig.externalAssets", "shields", { shouldDirty: true });
    } else {
      setValue("templateConfig.externalAssets", "none", { shouldDirty: true });
    }
  };

  const handleFallbackToCodePills = () => {
    handlePresentationChange("code-pills");
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold tracking-tight">Tech Stack & Tools</h3>
        <p className="text-xs text-muted-foreground mt-1">
          Search and select core programming languages, frameworks, and developer tools for your README profile.
        </p>
      </div>

      {/* Skills Selector */}
      <TechnologySelector
        id="skills-selector"
        selectedIds={skills}
        onSelectId={handleSelectSkill}
        onRemoveId={handleRemoveSkill}
        label="Skills & Programming Languages"
        description="Select programming languages and frameworks you work with."
        fieldName="Skills"
      />

      {/* Presentation Provider Selector */}
      <div className="p-5 rounded-lg border bg-card space-y-4 shadow-xs">
        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Technology Presentation Provider
            </h4>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Select how your skills and tools are formatted in the output README.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Code Pills (Default) */}
            <button
              type="button"
              onClick={() => handlePresentationChange("code-pills")}
              className={`p-3 text-left rounded-md border text-xs font-medium transition-all ${
                currentPresentation === "code-pills"
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:bg-muted/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">Code Pills (No Remote Assets)</span>
                {currentPresentation === "code-pills" && <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />}
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                Inline backtick elements (`TypeScript`). 100% network-free.
              </p>
            </button>

            {/* Text List */}
            <button
              type="button"
              onClick={() => handlePresentationChange("text")}
              className={`p-3 text-left rounded-md border text-xs font-medium transition-all ${
                currentPresentation === "text"
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:bg-muted/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">Text List</span>
                {currentPresentation === "text" && <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />}
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                Comma-separated plain text. Clean & simple.
              </p>
            </button>

            {/* Gitora SVGs */}
            <button
              type="button"
              disabled={!gitoraBaseUrl || !supportedPresentations.includes("gitora-icons")}
              onClick={() => handlePresentationChange("gitora-icons")}
              className={`p-3 text-left rounded-md border text-xs font-medium transition-all ${
                !gitoraBaseUrl || !supportedPresentations.includes("gitora-icons")
                  ? "opacity-50 cursor-not-allowed bg-muted/20 border-dashed"
                  : currentPresentation === "gitora-icons"
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:bg-muted/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">Gitora SVGs</span>
                {currentPresentation === "gitora-icons" && <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />}
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                {!gitoraBaseUrl
                  ? "Requires valid HTTPS production asset base URL."
                  : "Curated versioned vector SVGs hosted by Gitora."}
              </p>
            </button>

            {/* Skill Icons Grid */}
            <button
              type="button"
              disabled={!supportedPresentations.includes("skill-icons")}
              onClick={() => handlePresentationChange("skill-icons")}
              className={`p-3 text-left rounded-md border text-xs font-medium transition-all ${
                !supportedPresentations.includes("skill-icons")
                  ? "opacity-50 cursor-not-allowed bg-muted/20 border-dashed"
                  : currentPresentation === "skill-icons"
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:bg-muted/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">Skill Icons Grid</span>
                {currentPresentation === "skill-icons" && <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />}
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                Official composite SVG grid banner via skillicons.dev.
              </p>
            </button>

            {/* Shields.io Badges */}
            <button
              type="button"
              disabled={!supportedPresentations.includes("shields")}
              onClick={() => handlePresentationChange("shields")}
              className={`p-3 text-left rounded-md border text-xs font-medium transition-all ${
                !supportedPresentations.includes("shields")
                  ? "opacity-50 cursor-not-allowed bg-muted/20 border-dashed"
                  : currentPresentation === "shields"
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:bg-muted/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">Shields.io Badges</span>
                {currentPresentation === "shields" && <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />}
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                Flat technology image badges via img.shields.io.
              </p>
            </button>
          </div>

          {/* Sub-controls for Skill Icons */}
          {currentPresentation === "skill-icons" && (
            <div className="p-3 bg-muted/30 rounded-md border text-xs space-y-3">
              <span className="font-semibold text-foreground">Skill Icons Options</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="skill-theme" className="text-[11px]">
                    Grid Theme
                  </Label>
                  <select
                    id="skill-theme"
                    value={templateConfig?.skillIconsTheme || "dark"}
                    onChange={(e) =>
                      setValue("templateConfig.skillIconsTheme", e.target.value as "dark" | "light", {
                        shouldDirty: true,
                      })
                    }
                    className="w-full h-8 text-xs bg-background px-2 border rounded-md"
                  >
                    <option value="dark">Dark Theme (Default)</option>
                    <option value="light">Light Theme</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="skill-perline" className="text-[11px]">
                    Icons Per Line (1–15)
                  </Label>
                  <input
                    id="skill-perline"
                    type="number"
                    min={1}
                    max={15}
                    value={templateConfig?.skillIconsPerLine || 6}
                    onChange={(e) =>
                      setValue("templateConfig.skillIconsPerLine", parseInt(e.target.value, 10) || 6, {
                        shouldDirty: true,
                      })
                    }
                    className="w-full h-8 text-xs bg-background px-2 border rounded-md"
                  />
                </div>
              </div>
            </div>
          )}

          {/* External Asset Disclosure Notice */}
          {currentPresentation !== "text" && currentPresentation !== "code-pills" && (
            <div className="p-3.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-semibold">
                  <Info className="h-4 w-4 text-amber-600 shrink-0" />
                  <span>External Asset Disclosure & Reliability Notice</span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleFallbackToCodePills}
                  className="h-7 text-xs border-amber-500/40 hover:bg-amber-500/20 text-amber-900 dark:text-amber-200"
                >
                  Switch to Code Pills (Network-Free)
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] pt-1">
                <div>
                  <strong>Provider Hostname:</strong>{" "}
                  {currentPresentation === "gitora-icons"
                    ? gitoraBaseUrl
                      ? new URL(gitoraBaseUrl).hostname
                      : "gitora-md.vercel.app"
                    : currentPresentation === "skill-icons"
                    ? SKILL_ICONS_HOST
                    : SHIELDS_HOST}
                </div>
                <div>
                  <strong>Estimated Requests:</strong>{" "}
                  {currentPresentation === "skill-icons"
                    ? "1 request (Composite SVG grid)"
                    : `~${totalSelectedCount} HTTP requests (Estimated)`}
                </div>
                <div>
                  <strong>Reliability Note:</strong> Remote images are served by third-party infrastructure and may load slowly or fail if offline.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tools Selector */}
      <TechnologySelector
        id="tools-selector"
        selectedIds={tools}
        onSelectId={handleSelectTool}
        onRemoveId={handleRemoveTool}
        label="Tools & Developer Environment"
        description="Select developer tools, IDEs, platforms, and DevOps utilities."
        fieldName="Tools"
      />
    </div>
  );
}
