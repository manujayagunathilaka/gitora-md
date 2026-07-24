"use client";

import * as React from "react";
import { UseFormReturn } from "react-hook-form";
import { ProfileDraft } from "@/schemas/draft-schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface BasicsSectionProps {
  form: UseFormReturn<ProfileDraft>;
}

export function BasicsSection({ form }: BasicsSectionProps) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-medium">Basic Information</h3>
        <p className="text-sm text-muted-foreground">
          Enter your basic developer information for your README header.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="basics-name">
          Full Name <span className="text-destructive">*</span>
        </Label>
        <Input
          id="basics-name"
          placeholder="e.g. Jane Doe"
          aria-invalid={!!errors.basics?.name}
          aria-describedby={errors.basics?.name ? "basics-name-error" : undefined}
          {...register("basics.name")}
        />
        {errors.basics?.name && (
          <p id="basics-name-error" className="text-xs text-destructive">
            {errors.basics.name.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="basics-headline">Headline / Title (Optional)</Label>
        <Input
          id="basics-headline"
          placeholder="e.g. Senior Software Engineer & Open Source Enthusiast"
          {...register("basics.headline")}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="basics-location">Location (Optional)</Label>
        <Input
          id="basics-location"
          placeholder="e.g. San Francisco, CA"
          {...register("basics.location")}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="basics-avatar">Avatar URL (Optional)</Label>
        <Input
          id="basics-avatar"
          type="url"
          placeholder="https://github.com/username.png"
          aria-invalid={!!errors.basics?.avatarUrl}
          aria-describedby={errors.basics?.avatarUrl ? "basics-avatar-error" : undefined}
          {...register("basics.avatarUrl")}
        />
        {errors.basics?.avatarUrl && (
          <p id="basics-avatar-error" className="text-xs text-destructive">
            {errors.basics.avatarUrl.message}
          </p>
        )}
      </div>
    </div>
  );
}
