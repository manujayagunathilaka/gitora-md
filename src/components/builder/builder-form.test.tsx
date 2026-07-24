import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { ProfileDraft, DEFAULT_PROFILE_DRAFT } from "@/schemas/draft-schema";
import { BuilderForm } from "./builder-form";
import { StepStatus } from "./builder-step-nav";

function TestFormWrapper({
  selectedTemplateId = "minimal",
  onSelectTemplate = vi.fn(),
  activeStepId = "profile",
  onStepChange = vi.fn(),
  stepErrorCounts = { template: 0, profile: 0, "tech-stack": 0, projects: 0, social: 0, layout: 0, "preview-export": 0 },
  stepStatuses = { template: "visited", profile: "current", "tech-stack": "unvisited", projects: "unvisited", social: "unvisited", layout: "unvisited", "preview-export": "unvisited" } as Record<string, StepStatus>,
  isExportable = true,
}: {
  selectedTemplateId?: string;
  onSelectTemplate?: (id: string) => void;
  activeStepId?: string;
  onStepChange?: (step: string) => void;
  stepErrorCounts?: Record<string, number>;
  stepStatuses?: Record<string, StepStatus>;
  isExportable?: boolean;
}) {
  const form = useForm<ProfileDraft>({
    defaultValues: DEFAULT_PROFILE_DRAFT,
  });

  return (
    <BuilderForm
      form={form}
      selectedTemplateId={selectedTemplateId}
      onSelectTemplate={onSelectTemplate}
      activeStepId={activeStepId}
      onStepChange={onStepChange}
      stepErrorCounts={stepErrorCounts}
      stepStatuses={stepStatuses}
      isExportable={isExportable}
    />
  );
}

describe("BuilderForm", () => {
  it("renders 7-step builder step navigation and profile inputs", () => {
    render(<TestFormWrapper />);

    expect(screen.getByRole("button", { name: /Step 1: Template/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Step 2: Profile/i })).toHaveAttribute("aria-current", "step");
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
  });

  it("renders accessible error indicator badges on step buttons when errors exist", () => {
    render(
      <TestFormWrapper
        stepErrorCounts={{ projects: 1, template: 0, profile: 0, "tech-stack": 0, social: 0, layout: 0, "preview-export": 0 }}
        stepStatuses={{ projects: "attention" } as Record<string, StepStatus>}
      />
    );

    const projectsStepBtn = screen.getByRole("button", {
      name: /Step 4: Projects, 1 item needs attention/i,
    });
    expect(projectsStepBtn).toBeInTheDocument();
  });

  it("allows selecting and removing technologies in Tech Stack step", async () => {
    const user = userEvent.setup();
    render(<TestFormWrapper activeStepId="tech-stack" />);

    const searchInput = screen.getByPlaceholderText(/Search skills/i);
    await user.type(searchInput, "ts");

    const addButton = screen.getByRole("button", { name: /Add TypeScript to Skills/i });
    await user.click(addButton);

    expect(screen.getByRole("button", { name: /Remove TypeScript from Skills/i })).toBeInTheDocument();

    const removeButton = screen.getByRole("button", {
      name: /Remove TypeScript from Skills/i,
    });
    await user.click(removeButton);

    expect(screen.queryByRole("button", { name: /Remove TypeScript from Skills/i })).not.toBeInTheDocument();
  });
});
