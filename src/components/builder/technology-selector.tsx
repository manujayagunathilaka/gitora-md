"use client";

import * as React from "react";
import {
  TECHNOLOGY_CATEGORIES,
  searchTechnologies,
  getTechnologyById,
  TechnologyCategory,
} from "@/data/technology-catalog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Search, Check, Plus, X, Info } from "lucide-react";

interface TechnologySelectorProps {
  id: string;
  selectedIds: string[];
  onSelectId: (id: string) => void;
  onRemoveId: (id: string) => void;
  label: string;
  description: string;
  fieldName: "Skills" | "Tools";
}

export function TechnologySelector({
  id,
  selectedIds = [],
  onSelectId,
  onRemoveId,
  label,
  description,
  fieldName,
}: TechnologySelectorProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState<TechnologyCategory | "all">("all");

  const searchResults = React.useMemo(() => {
    return searchTechnologies(searchQuery, activeCategory);
  }, [searchQuery, activeCategory]);

  const selectedTechObjects = React.useMemo(() => {
    return selectedIds
      .map((selectedId) => {
        const catalogItem = getTechnologyById(selectedId);
        if (catalogItem) return catalogItem;
        // Plain text fallback if an older draft string exists
        return {
          id: selectedId,
          name: selectedId,
          category: "tools" as const,
          slug: "",
          color: "666666",
          aliases: [],
          keywords: [],
        };
      })
      .filter(Boolean);
  }, [selectedIds]);

  return (
    <div className="space-y-4">
      {/* Label and Description */}
      <div className="space-y-1">
        <Label htmlFor={`${id}-search`} className="text-sm font-semibold">
          {label}
        </Label>
        <p id={`${id}-desc`} className="text-xs text-muted-foreground">
          {description}
        </p>
      </div>

      {/* Selected Technology Chips Bar */}
      {selectedTechObjects.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span>Selected ({selectedTechObjects.length}):</span>
          </div>
          <div className="flex flex-wrap gap-1.5 p-3 rounded-lg border bg-muted/20">
            {selectedTechObjects.map((tech) => (
              <span
                key={tech.id}
                className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground border border-border shadow-xs transition-colors"
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: `#${tech.color || "666666"}` }}
                  aria-hidden="true"
                />
                <span>{tech.name}</span>
                <button
                  type="button"
                  onClick={() => onRemoveId(tech.id)}
                  aria-label={`Remove ${tech.name} from ${fieldName}`}
                  className="hover:text-destructive focus:outline-none focus:ring-1 focus:ring-ring rounded-full p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Search Input & Category Filters Container */}
      <div className="space-y-3 p-4 rounded-lg border bg-card shadow-xs">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            id={`${id}-search`}
            type="search"
            placeholder={`Search ${fieldName.toLowerCase()} (e.g. TypeScript, React, Docker)...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-describedby={`${id}-desc`}
            className="pl-9 h-9 text-xs"
          />
        </div>

        {/* Scrollable Category Filter Chips Bar (Mobile 320px Usable) */}
        <div
          className="flex items-center gap-1 overflow-x-auto pb-1 pt-1 scrollbar-none text-xs"
          role="group"
          aria-label={`${fieldName} Category Filters`}
        >
          {TECHNOLOGY_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={isActive}
                className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors shrink-0 ${
                  isActive
                    ? "bg-accent-emphasis text-accent-on-emphasis shadow-xs"
                    : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search Results Count Accessibility Live Region */}
        <div className="sr-only" aria-live="polite" role="status">
          {searchResults.length === 0
            ? `No technologies found for ${searchQuery}`
            : `Found ${searchResults.length} technologies`}
        </div>

        {/* Results List Grid */}
        <div className="max-h-56 overflow-y-auto pt-1 pr-1 space-y-1">
          {searchResults.length === 0 ? (
            <div className="p-6 text-center text-xs text-muted-foreground">
              No matching technologies found for &quot;{searchQuery}&quot;.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1.5">
              {searchResults.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                return (
                  <Button
                    key={item.id}
                    type="button"
                    variant={isSelected ? "secondary" : "outline"}
                    size="sm"
                    disabled={isSelected}
                    aria-disabled={isSelected}
                    onClick={() => {
                      if (!isSelected) {
                        onSelectId(item.id);
                      }
                    }}
                    aria-label={
                      isSelected
                        ? `${item.name} is already selected in ${fieldName}`
                        : `Add ${item.name} to ${fieldName}`
                    }
                    className={`justify-between h-8 text-xs px-2.5 font-normal ${
                      isSelected ? "opacity-60 cursor-not-allowed bg-muted" : "hover:bg-muted/80"
                    }`}
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: `#${item.color}` }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.name}</span>
                    </span>

                    {isSelected ? (
                      <span className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground">
                        <Check className="h-3 w-3" /> Selected
                      </span>
                    ) : (
                      <Plus className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    )}
                  </Button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Non-blocking Technology Count Guidance */}
      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground pt-1">
        <Info className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        <span>8–15 technologies usually keeps a README profile clean and easy to scan.</span>
      </div>
    </div>
  );
}
