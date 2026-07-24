"use client";

import * as React from "react";
import { UseFormReturn } from "react-hook-form";
import { ProfileDraft } from "@/schemas/draft-schema";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AboutSectionProps {
  form: UseFormReturn<ProfileDraft>;
}

export function AboutSection({ form }: AboutSectionProps) {
  const { register } = form;

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-medium">About You</h3>
        <p className="text-sm text-muted-foreground">
          Share your background, current focus, and developer interests.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="about-bio">Bio / Summary</Label>
        <Textarea
          id="about-bio"
          placeholder="Tell developers about your work, background, and passion..."
          rows={4}
          {...register("about.bio")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="about-current-work">Currently working on</Label>
          <Input
            id="about-current-work"
            placeholder="e.g. Next.js Open Source project"
            {...register("about.currentWork")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="about-learning">Currently learning</Label>
          <Input
            id="about-learning"
            placeholder="e.g. Rust, WebAssembly"
            {...register("about.currentlyLearning")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="about-collaboration">Looking to collaborate on</Label>
          <Input
            id="about-collaboration"
            placeholder="e.g. Open Source web tools"
            {...register("about.collaborationInterests")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="about-ask-me">Ask me about</Label>
          <Input
            id="about-ask-me"
            placeholder="e.g. React, UI/UX, TypeScript"
            {...register("about.askMeAbout")}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="about-fun-fact">Fun Fact</Label>
        <Input
          id="about-fun-fact"
          placeholder="e.g. I make espresso coffee every morning ☕"
          {...register("about.funFact")}
        />
      </div>
    </div>
  );
}
