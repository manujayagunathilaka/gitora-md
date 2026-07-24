import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { ProfileDraft, DEFAULT_PROFILE_DRAFT } from "@/schemas/draft-schema";
import { SectionReorderControls } from "./section-reorder-controls";

function TestWrapper() {
  const form = useForm<ProfileDraft>({
    defaultValues: DEFAULT_PROFILE_DRAFT,
  });
  return <SectionReorderControls form={form} />;
}

describe("SectionReorderControls Component", () => {
  it("renders section toggles and move up/down buttons", () => {
    render(<TestWrapper />);

    expect(screen.getByText("Section Order & Visibility")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Move About Me section up/i })).toBeInTheDocument();
  });

  it("disables Move Up on the first item and Move Down on the last item", () => {
    render(<TestWrapper />);

    const moveUpFirst = screen.getByRole("button", { name: /Move Header & Title section up/i });
    expect(moveUpFirst).toBeDisabled();

    const moveDownLast = screen.getByRole("button", { name: /Move Contact & Links section down/i });
    expect(moveDownLast).toBeDisabled();
  });

  it("announces movement in live status region", () => {
    render(<TestWrapper />);

    const moveDownAbout = screen.getByRole("button", { name: /Move About Me section down/i });
    fireEvent.click(moveDownAbout);

    const statusRegion = screen.getByRole("status");
    expect(statusRegion).toHaveTextContent(/moved to position/i);
  });
});
