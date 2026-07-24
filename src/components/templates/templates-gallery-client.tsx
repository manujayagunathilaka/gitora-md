"use client";

import * as React from "react";
import Link from "next/link";
import { getAllTemplates, STABLE_TEMPLATE_CATEGORIES } from "@/templates/registry";
import { TemplateCategory } from "@/types/template";
import { Button } from "@/components/ui/button";
import { ArrowRight, Eye, Sparkles } from "lucide-react";
import { TemplateMiniPreview } from "@/components/templates/template-mini-preview";

export function TemplatesGalleryClient() {
  const [activeCategory, setActiveCategory] = React.useState<TemplateCategory | "all">("all");
  const allTemplates = getAllTemplates();

  const filteredTemplates = React.useMemo(() => {
    if (activeCategory === "all") return allTemplates;
    return allTemplates.filter((t) => t.category === activeCategory);
  }, [activeCategory, allTemplates]);

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl space-y-8">
      {/* Header */}
      <div className="space-y-2 text-center sm:text-left">
        <h1 className="text-3xl font-bold tracking-tight">README Templates Gallery</h1>
        <p className="text-muted-foreground text-sm max-w-2xl">
          Browse 10 curated developer README templates for your GitHub profile. Select a category or preview full designs.
        </p>
      </div>

      {/* Category Tabs Bar */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-muted rounded-lg border max-w-fit">
        {STABLE_TEMPLATE_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={isActive}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                isActive
                  ? "bg-background text-foreground shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Grid of Templates */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="flex flex-col justify-between p-6 rounded-lg border bg-card shadow-sm hover:border-accent-emphasis/40 transition-colors">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase font-semibold tracking-wider text-accent-fg bg-accent-subtle/30 px-2 py-0.5 rounded border border-accent-emphasis/20">
                  {template.category}
                </span>
                {template.featured && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded border border-amber-500/20">
                    <Sparkles className="h-2.5 w-2.5" /> Featured
                  </span>
                )}
              </div>
              <div>
                <h2 className="text-lg font-semibold tracking-tight">{template.name}</h2>
                <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                  {template.description}
                </p>
              </div>

              {/* Tags */}
              {template.tags && template.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {template.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono bg-muted px-1.5 py-0.5 rounded text-muted-foreground">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Reusable Shared Mini-Preview Architecture */}
              <TemplateMiniPreview templateId={template.id} />
            </div>

            <div className="flex items-center justify-between gap-2 pt-4 mt-4 border-t">
              <Button asChild variant="outline" size="sm" className="w-1/2 text-xs font-medium">
                <Link href={`/templates/${template.id}`} aria-label={`View full preview for ${template.name} template`}>
                  <Eye className="h-3.5 w-3.5 mr-1" /> Preview
                </Link>
              </Button>
              <Button asChild variant="default" size="sm" className="w-1/2 text-xs font-semibold">
                <Link href={`/builder?template=${template.id}`} aria-label={`Use ${template.name} template in builder`}>
                  Use Template <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
