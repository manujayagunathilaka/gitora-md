"use client";

import * as React from "react";
import { UseFormReturn, useFieldArray } from "react-hook-form";
import { ProfileDraft } from "@/schemas/draft-schema";
import { isPartiallyInvalidProject } from "@/lib/profile-normalization";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, FolderPlus } from "lucide-react";

interface ProjectsSectionProps {
  form: UseFormReturn<ProfileDraft>;
}

interface ProjectTechnologiesInputProps {
  id: string;
  placeholder?: string;
  value: string[];
  onChange: (value: string[]) => void;
}

function ProjectTechnologiesInput({
  id,
  placeholder,
  value,
  onChange,
}: ProjectTechnologiesInputProps) {
  const [text, setText] = React.useState(() => (value || []).join(", "));

  React.useEffect(() => {
    const currentParsed = text.split(",").map((t) => t.trim()).filter(Boolean);
    if (JSON.stringify(currentParsed) !== JSON.stringify(value || [])) {
      setText((value || []).join(", "));
    }
  }, [value]);

  return (
    <Input
      id={id}
      placeholder={placeholder}
      value={text}
      onChange={(e) => {
        const val = e.target.value;
        setText(val);
        const parsed = val.split(",").map((t) => t.trim()).filter(Boolean);
        onChange(parsed);
      }}
    />
  );
}

export function ProjectsSection({ form }: ProjectsSectionProps) {
  const { register, control, watch, setValue, formState: { touchedFields } } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "projects",
  });

  const handleAddProject = () => {
    append({
      id: `proj-${Date.now()}`,
      name: "",
      description: "",
      repositoryUrl: "",
      liveUrl: "",
      technologies: [],
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Featured Projects</h3>
          <p className="text-sm text-muted-foreground">
            Highlight your top open-source projects or applications (Optional).
          </p>
        </div>
        {fields.length > 0 && (
          <Button
            type="button"
            onClick={handleAddProject}
            variant="outline"
            size="sm"
            aria-label="Add another project"
          >
            <Plus className="h-4 w-4 mr-1" /> Add Project
          </Button>
        )}
      </div>

      {fields.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center space-y-3 bg-muted/20">
          <FolderPlus className="h-8 w-8 mx-auto text-muted-foreground" />
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">No featured projects added yet</h4>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              Projects are completely optional. Click below if you would like to showcase a repository or live application.
            </p>
          </div>
          <Button type="button" onClick={handleAddProject} size="sm">
            <Plus className="h-4 w-4 mr-1" /> Add Project
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {fields.map((field, index) => {
            const projectVal = watch(`projects.${index}`);
            const isTouched = touchedFields.projects?.[index]?.name;
            const hasError = isTouched && isPartiallyInvalidProject(projectVal);

            return (
              <div
                key={field.id}
                className="rounded-lg border p-4 space-y-4 bg-card shadow-sm"
              >
                <div className="flex items-center justify-between border-b pb-2">
                  <span className="text-sm font-semibold">Project #{index + 1}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => remove(index)}
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    aria-label={`Remove project ${index + 1}`}
                  >
                    <Trash2 className="h-4 w-4 mr-1" /> Remove
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`project-${index}-name`}>
                    Project Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id={`project-${index}-name`}
                    placeholder="e.g. Gitora.md"
                    aria-invalid={hasError}
                    aria-describedby={hasError ? `project-${index}-name-error` : undefined}
                    {...register(`projects.${index}.name`)}
                  />
                  {hasError && (
                    <p id={`project-${index}-name-error`} className="text-xs text-destructive">
                      Project name is required when project details are provided.
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`project-${index}-desc`}>Description</Label>
                  <Textarea
                    id={`project-${index}-desc`}
                    placeholder="Brief summary of what this project does..."
                    rows={2}
                    {...register(`projects.${index}.description`)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor={`project-${index}-repo`}>Repository URL</Label>
                    <Input
                      id={`project-${index}-repo`}
                      type="url"
                      placeholder="https://github.com/username/repo"
                      {...register(`projects.${index}.repositoryUrl`)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`project-${index}-live`}>Live Demo URL</Label>
                    <Input
                      id={`project-${index}-live`}
                      type="url"
                      placeholder="https://my-app.vercel.app"
                      {...register(`projects.${index}.liveUrl`)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`project-${index}-tech`}>Technologies (comma separated)</Label>
                  <ProjectTechnologiesInput
                    id={`project-${index}-tech`}
                    placeholder="e.g. Next.js, TypeScript, Tailwind"
                    value={watch(`projects.${index}.technologies`) || []}
                    onChange={(parsed) => {
                      setValue(`projects.${index}.technologies`, parsed, { shouldDirty: true });
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
