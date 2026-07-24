"use client";

import * as React from "react";
import { UseFormReturn } from "react-hook-form";
import { ProfileDraft } from "@/schemas/draft-schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface GitHubSectionProps {
  form: UseFormReturn<ProfileDraft>;
}

export function GitHubSection({ form }: GitHubSectionProps) {
  const { register } = form;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">GitHub Account</h3>
        <p className="text-sm text-muted-foreground">
          Enter your GitHub username to link your profile.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="github-username">GitHub Username</Label>
        <Input
          id="github-username"
          placeholder="e.g. octocat"
          {...register("github.username")}
        />
      </div>

      {/* Clearly marked deferred section */}
      <div className="rounded-lg border bg-muted/40 p-4 space-y-2 text-xs text-muted-foreground">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-foreground">GitHub Stats Cards</span>
          <span className="bg-secondary text-secondary-foreground px-2 py-0.5 rounded font-mono font-medium">
            Coming Later
          </span>
        </div>
        <p>
          Third-party stats card customization (commit streak, top languages, contribution graphs) is currently deferred for MVP release stability.
        </p>
      </div>
    </div>
  );
}
