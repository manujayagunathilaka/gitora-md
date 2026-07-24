"use client";

import * as React from "react";
import { getTemplate, getAllTemplates } from "@/templates/registry";
import { copyToClipboard } from "@/lib/clipboard";
import { downloadMarkdownFile } from "@/lib/download-markdown";
import { GitHubMarkdownPreview } from "@/components/preview/github-markdown-preview";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Copy, Download, RotateCcw, Eye, Code, AlertCircle, Check, ArrowRight, LayoutTemplate } from "lucide-react";

interface PreviewPanelProps {
  previewMarkdown: string;
  exportMarkdown: string;
  isExportable: boolean;
  totalInvalidItems: number;
  firstErrorSection?: string;
  onNavigateToSection: (section: string) => void;
  selectedTemplateId: string;
  onSelectTemplate?: (templateId: string) => void;
  onReset: () => void;
  viewMode: "rendered" | "source";
  onViewModeChange: (mode: "rendered" | "source") => void;
}

export function PreviewPanel({
  previewMarkdown,
  exportMarkdown,
  isExportable,
  totalInvalidItems,
  firstErrorSection,
  onNavigateToSection,
  selectedTemplateId,
  onSelectTemplate,
  onReset,
  viewMode,
  onViewModeChange,
}: PreviewPanelProps) {
  const [isCopying, setIsCopying] = React.useState(false);
  const [copySuccess, setCopySuccess] = React.useState(false);
  const [statusMessage, setStatusMessage] = React.useState("");
  const [showResetModal, setShowResetModal] = React.useState(false);

  const resetTriggerRef = React.useRef<HTMLButtonElement>(null);
  const template = getTemplate(selectedTemplateId);
  const allTemplates = getAllTemplates();

  const handleCopy = async () => {
    if (!isExportable || !exportMarkdown) return;
    setIsCopying(true);
    const success = await copyToClipboard(exportMarkdown);
    setIsCopying(false);
    if (success) {
      setCopySuccess(true);
      setStatusMessage("Markdown copied to clipboard successfully.");
      setTimeout(() => setCopySuccess(false), 2000);
    } else {
      setStatusMessage("Failed to copy Markdown to clipboard.");
    }
  };

  const handleDownload = () => {
    if (!isExportable || !exportMarkdown) return;
    const success = downloadMarkdownFile(exportMarkdown, "README.md");
    if (success) {
      setStatusMessage("README.md downloaded successfully.");
    } else {
      setStatusMessage("Failed to download README.md.");
    }
  };

  const handleConfirmReset = () => {
    setShowResetModal(false);
    onReset();
    setStatusMessage("Builder draft reset to defaults.");
    setTimeout(() => {
      resetTriggerRef.current?.focus();
    }, 100);
  };

  return (
    <div className="flex flex-col h-full rounded-lg border bg-card shadow-sm overflow-hidden">
      {/* Accessible Live Region for Status Feedback */}
      <div className="sr-only" aria-live="polite" role="status">
        {statusMessage}
      </div>

      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/40 p-3">
        <div className="flex items-center gap-1 rounded-md bg-muted p-1">
          <Button
            type="button"
            variant={viewMode === "rendered" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewModeChange("rendered")}
            className="h-8 text-xs font-medium"
            aria-label="Rendered Preview Mode"
          >
            <Eye className="h-3.5 w-3.5 mr-1" /> Rendered
          </Button>
          <Button
            type="button"
            variant={viewMode === "source" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewModeChange("source")}
            className="h-8 text-xs font-medium"
            aria-label="Markdown Source Mode"
          >
            <Code className="h-3.5 w-3.5 mr-1" /> Source
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopy}
            disabled={!isExportable || isCopying}
            className="h-8 text-xs"
            aria-label="Copy Markdown to Clipboard"
          >
            {copySuccess ? (
              <>
                <Check className="h-3.5 w-3.5 mr-1 text-green-600" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 mr-1" /> Copy
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={handleDownload}
            disabled={!isExportable}
            className="h-8 text-xs"
            aria-label="Download README.md"
          >
            <Download className="h-3.5 w-3.5 mr-1" /> Download
          </Button>

          <Button
            ref={resetTriggerRef}
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowResetModal(true)}
            className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
            aria-label="Reset Builder Draft"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Non-blocking Summary Banner when optional items need attention */}
      {totalInvalidItems > 0 && (
        <div className="flex items-center justify-between gap-2 border-b bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-400">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>
              {totalInvalidItems} {totalInvalidItems > 1 ? "items need" : "item needs"} attention. Preview is showing valid content only.
            </span>
          </div>
          {firstErrorSection && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onNavigateToSection(firstErrorSection)}
              className="h-7 text-xs font-semibold hover:bg-amber-500/20 text-amber-800 dark:text-amber-300"
            >
              Fix in {firstErrorSection.charAt(0).toUpperCase() + firstErrorSection.slice(1)}{" "}
              <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          )}
        </div>
      )}

      {/* Quick Change Template Indicator Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2 text-[11px] text-muted-foreground bg-muted/20">
        <div className="flex items-center gap-2">
          <LayoutTemplate className="h-3.5 w-3.5 text-primary shrink-0" />
          <span className="font-semibold text-foreground">Template:</span>
          {onSelectTemplate ? (
            <select
              value={selectedTemplateId}
              onChange={(e) => onSelectTemplate(e.target.value)}
              className="h-7 text-xs bg-card border rounded-md px-2 font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-ring cursor-pointer hover:border-primary/50 transition-colors"
              aria-label="Change README Template"
            >
              {allTemplates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          ) : (
            <strong>{template?.name || "Minimal"}</strong>
          )}
        </div>
        <span className="font-mono text-[10px]">
          {viewMode === "source"
            ? isExportable
              ? "Validated Source Output"
              : "Preview Source Output"
            : "GitHub-style Preview"}
        </span>
      </div>

      {/* Preview Content Body */}
      <div className="flex-1 p-6 overflow-y-auto min-h-[400px]">
        {viewMode === "rendered" ? (
          previewMarkdown.trim() ? (
            <GitHubMarkdownPreview content={previewMarkdown} />
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
              <p className="text-base font-medium mb-1">Your README preview is empty</p>
              <p className="text-xs max-w-xs">
                Fill in your Full Name in the Basics tab to start generating your GitHub Profile README.
              </p>
            </div>
          )
        ) : (
          <textarea
            readOnly
            value={previewMarkdown}
            className="w-full h-full min-h-[400px] resize-none font-mono text-xs bg-muted/30 p-4 rounded-md border focus:outline-none"
            aria-label="Preview Markdown Source Output"
          />
        )}
      </div>

      {/* Reset Confirmation Dialog */}
      <Dialog open={showResetModal} onOpenChange={setShowResetModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset Builder Draft?</DialogTitle>
            <DialogDescription>
              This action will clear your local draft and reset all profile fields and template selections to clean default values. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowResetModal(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirmReset}
            >
              Reset Draft
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
