import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TechnologySelector } from "./technology-selector";

describe("TechnologySelector Component", () => {
  it("renders search input and category filters", () => {
    render(
      <TechnologySelector
        id="skills"
        selectedIds={[]}
        onSelectId={vi.fn()}
        onRemoveId={vi.fn()}
        label="Skills & Programming Languages"
        description="Select your core skills"
        fieldName="Skills"
      />
    );

    expect(screen.getByLabelText(/Skills & Programming Languages/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Languages" })).toBeInTheDocument();
  });

  it("filters technologies by search query and alias", () => {
    render(
      <TechnologySelector
        id="skills"
        selectedIds={[]}
        onSelectId={vi.fn()}
        onRemoveId={vi.fn()}
        label="Skills"
        description="Search test"
        fieldName="Skills"
      />
    );

    const searchInput = screen.getByPlaceholderText(/Search skills/i);
    fireEvent.change(searchInput, { target: { value: "ts" } });

    expect(screen.getByRole("button", { name: /Add TypeScript to Skills/i })).toBeInTheDocument();
  });

  it("calls onSelectId when an unselected technology is clicked", () => {
    const handleSelect = vi.fn();
    render(
      <TechnologySelector
        id="skills"
        selectedIds={[]}
        onSelectId={handleSelect}
        onRemoveId={vi.fn()}
        label="Skills"
        description="Select test"
        fieldName="Skills"
      />
    );

    const addBtn = screen.getByRole("button", { name: /Add TypeScript to Skills/i });
    fireEvent.click(addBtn);
    expect(handleSelect).toHaveBeenCalledWith("typescript");
  });

  it("displays selected technologies with disabled button state and call onRemoveId when chip is clicked", () => {
    const handleRemove = vi.fn();
    render(
      <TechnologySelector
        id="skills"
        selectedIds={["typescript"]}
        onSelectId={vi.fn()}
        onRemoveId={handleRemove}
        label="Skills"
        description="Selected test"
        fieldName="Skills"
      />
    );

    // Results button is disabled
    const selectedResultBtn = screen.getByRole("button", { name: /TypeScript is already selected in Skills/i });
    expect(selectedResultBtn).toBeDisabled();

    // Chip remove button is present
    const removeBtn = screen.getByRole("button", { name: /Remove TypeScript from Skills/i });
    fireEvent.click(removeBtn);
    expect(handleRemove).toHaveBeenCalledWith("typescript");
  });
});
