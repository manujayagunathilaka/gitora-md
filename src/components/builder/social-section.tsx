"use client";

import * as React from "react";
import { UseFormReturn, useFieldArray } from "react-hook-form";
import { ProfileDraft } from "@/schemas/draft-schema";
import { SOCIAL_PLATFORMS, SocialPlatform } from "@/types/domain-constants";
import { isPartiallyInvalidSocialLink } from "@/lib/profile-normalization";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, Link as LinkIcon } from "lucide-react";

interface SocialSectionProps {
  form: UseFormReturn<ProfileDraft>;
}

export function SocialSection({ form }: SocialSectionProps) {
  const { register, control, watch, formState: { touchedFields } } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "socialLinks",
  });

  const handleAddSocial = () => {
    append({
      id: `social-${Date.now()}`,
      platform: "github",
      label: "",
      value: "",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Social & Contact Links</h3>
          <p className="text-sm text-muted-foreground">
            Connect your profile to social platforms, portfolio, or email (Optional).
          </p>
        </div>
        {fields.length > 0 && (
          <Button
            type="button"
            onClick={handleAddSocial}
            variant="outline"
            size="sm"
            aria-label="Add another social link"
          >
            <Plus className="h-4 w-4 mr-1" /> Add Social Link
          </Button>
        )}
      </div>

      {fields.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center space-y-3 bg-muted/20">
          <LinkIcon className="h-8 w-8 mx-auto text-muted-foreground" />
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">No social links added yet</h4>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              Social links are optional. Click below to add links to GitHub, LinkedIn, Twitter, or email.
            </p>
          </div>
          <Button type="button" onClick={handleAddSocial} size="sm">
            <Plus className="h-4 w-4 mr-1" /> Add Social Link
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {fields.map((field, index) => {
            const socialVal = watch(`socialLinks.${index}`);
            const platform = socialVal?.platform || "github";
            const isEmail = platform === "email";
            const isTouched = touchedFields.socialLinks?.[index]?.value;
            const hasError = isTouched && isPartiallyInvalidSocialLink(socialVal);

            return (
              <div key={field.id} className="rounded-lg border p-4 space-y-3 bg-card shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Link #{index + 1}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => remove(index)}
                    className="h-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                    aria-label={`Remove social link ${index + 1}`}
                  >
                    <Trash2 className="h-3.5 w-3.5 mr-1" /> Remove
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor={`social-${index}-platform`}>Platform</Label>
                    <select
                      id={`social-${index}-platform`}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      {...register(`socialLinks.${index}.platform` as const)}
                    >
                      {SOCIAL_PLATFORMS.map((p: SocialPlatform) => (
                        <option key={p} value={p}>
                          {p.charAt(0).toUpperCase() + p.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor={`social-${index}-label`}>Label (Optional)</Label>
                    <Input
                      id={`social-${index}-label`}
                      placeholder={isEmail ? "e.g. Email Me" : "e.g. GitHub"}
                      {...register(`socialLinks.${index}.label`)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor={`social-${index}-value`}>
                      {isEmail ? "Email Address *" : "URL *"}
                    </Label>
                    <Input
                      id={`social-${index}-value`}
                      type={isEmail ? "email" : "url"}
                      placeholder={isEmail ? "user@example.com" : "https://github.com/username"}
                      aria-invalid={hasError}
                      aria-describedby={hasError ? `social-${index}-error` : undefined}
                      {...register(`socialLinks.${index}.value`)}
                    />
                    {hasError && (
                      <p id={`social-${index}-error`} className="text-xs text-destructive">
                        {isEmail
                          ? "A valid email address is required."
                          : "URL must use a valid http:// or https:// protocol."}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
