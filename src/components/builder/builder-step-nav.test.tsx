import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BuilderStepNav, BUILDER_STEPS } from "./builder-step-nav";

describe("BuilderStepNav Component", () => {
  it("renders all 7 builder steps in order", () => {
    render(
      <BuilderStepNav
        currentStepId="template"
        onSelectStep={vi.fn()}
        stepStatuses={{}}
        stepErrorCounts={{}}
      />
    );

    expect(BUILDER_STEPS).toHaveLength(7);
    expect(screen.getByRole("button", { name: /Step 1: Template/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Step 7: Preview & Export/i })).toBeInTheDocument();
  });

  it("marks current step with aria-current='step'", () => {
    render(
      <BuilderStepNav
        currentStepId="profile"
        onSelectStep={vi.fn()}
        stepStatuses={{ profile: "current" }}
        stepErrorCounts={{}}
      />
    );

    const profileStepBtn = screen.getByRole("button", { name: /Step 2: Profile/i });
    expect(profileStepBtn).toHaveAttribute("aria-current", "step");
  });

  it("invokes onSelectStep when a step button is clicked", () => {
    const handleSelectStep = vi.fn();
    render(
      <BuilderStepNav
        currentStepId="template"
        onSelectStep={handleSelectStep}
        stepStatuses={{}}
        stepErrorCounts={{}}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /Step 3: Tech Stack/i }));
    expect(handleSelectStep).toHaveBeenCalledWith("tech-stack");
  });

  it("renders accessible error indicator badges when step error counts exist", () => {
    render(
      <BuilderStepNav
        currentStepId="template"
        onSelectStep={vi.fn()}
        stepStatuses={{ projects: "attention" }}
        stepErrorCounts={{ projects: 1 }}
      />
    );

    const projectsStepBtn = screen.getByRole("button", {
      name: /Step 4: Projects, 1 item needs attention/i,
    });
    expect(projectsStepBtn).toBeInTheDocument();
  });
});
