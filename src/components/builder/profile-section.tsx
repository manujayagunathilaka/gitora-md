"use client";

import * as React from "react";
import { UseFormReturn } from "react-hook-form";
import { ProfileDraft } from "@/schemas/draft-schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ProfileSectionProps {
  form: UseFormReturn<ProfileDraft>;
}

export function ProfileSection({ form }: ProfileSectionProps) {
  const { register, formState: { errors } } = form;

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold tracking-tight">Profile Details</h3>
        <p className="text-xs text-muted-foreground mt-1">
          Provide your basic info, headline, bio, and personal details for your README profile.
        </p>
      </div>

      {/* Subsection 1: Basic Profile */}
      <div className="space-y-4 p-4 rounded-lg border bg-card shadow-xs">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Basic Profile
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="basics-name" className="text-xs">
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="basics-name"
              placeholder="e.g. Alex Morgan"
              {...register("basics.name")}
              aria-invalid={Boolean(errors.basics?.name)}
              className="h-8 text-xs"
            />
            {errors.basics?.name && (
              <p className="text-[11px] text-destructive">{errors.basics.name.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="basics-headline" className="text-xs">
              Headline / Title
            </Label>
            <Input
              id="basics-headline"
              placeholder="e.g. Full Stack Developer | Open Source Builder"
              {...register("basics.headline")}
              className="h-8 text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="space-y-1.5">
            <Label htmlFor="basics-location" className="text-xs">
              Location (Optional)
            </Label>
            <Input
              id="basics-location"
              placeholder="e.g. San Francisco, CA"
              {...register("basics.location")}
              className="h-8 text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="basics-avatar" className="text-xs">
              Avatar Image URL (Optional)
            </Label>
            <Input
              id="basics-avatar"
              type="url"
              placeholder="https://github.com/username.png"
              {...register("basics.avatarUrl")}
              className="h-8 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Subsection 2: About You */}
      <div className="space-y-4 p-4 rounded-lg border bg-card shadow-xs">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          About You
        </h4>

        <div className="space-y-1.5">
          <Label htmlFor="about-bio" className="text-xs">
            Bio Summary
          </Label>
          <Textarea
            id="about-bio"
            rows={3}
            placeholder="Passionate developer crafting modern web applications and open-source tooling..."
            {...register("about.bio")}
            className="text-xs"
          />
        </div>
      </div>

      {/* Subsection 3: Current Focus */}
      <div className="space-y-4 p-4 rounded-lg border bg-card shadow-xs">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Current Focus
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="about-work" className="text-xs">
              Currently Working On
            </Label>
            <Input
              id="about-work"
              placeholder="e.g. Building Gitora.md profile generator"
              {...register("about.currentWork")}
              className="h-8 text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="about-learning" className="text-xs">
              Currently Learning
            </Label>
            <Input
              id="about-learning"
              placeholder="e.g. Rust, WebAssembly, Distributed Systems"
              {...register("about.currentlyLearning")}
              className="h-8 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Subsection 4: Personal Details */}
      <div className="space-y-4 p-4 rounded-lg border bg-card shadow-xs">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Personal Details & Collaboration
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="about-collab" className="text-xs">
              Looking to Collaborate On
            </Label>
            <Input
              id="about-collab"
              placeholder="e.g. Open-source devtools"
              {...register("about.collaborationInterests")}
              className="h-8 text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="about-ask" className="text-xs">
              Ask Me About
            </Label>
            <Input
              id="about-ask"
              placeholder="e.g. React, Next.js, Architecture"
              {...register("about.askMeAbout")}
              className="h-8 text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="about-fact" className="text-xs">
              Fun Fact
            </Label>
            <Input
              id="about-fact"
              placeholder="e.g. I make specialty pour-over coffee"
              {...register("about.funFact")}
              className="h-8 text-xs"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
