import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PreviewPanel } from "./preview-panel";

describe("PreviewPanel", () => {
  it("disables Copy and Download buttons when isExportable is false but renders preview content", () => {
    render(
      <PreviewPanel
        previewMarkdown="# Jane Doe&#10;&#10;## About Me&#10;Passionate dev"
        exportMarkdown=""
        isExportable={false}
        totalInvalidItems={1}
        firstErrorSection="projects"
        onNavigateToSection={vi.fn()}
        selectedTemplateId="minimal"
        onReset={vi.fn()}
        viewMode="rendered"
        onViewModeChange={vi.fn()}
      />
    );

    const copyBtn = screen.getByRole("button", { name: /Copy/i });
    const downloadBtn = screen.getByRole("button", { name: /Download/i });

    expect(copyBtn).toBeDisabled();
    expect(downloadBtn).toBeDisabled();

    // Verify resilient preview text remains visible
    expect(screen.getByText(/Jane Doe/i)).toBeInTheDocument();

    // Verify non-blocking error summary notice
    expect(screen.getByText(/1 item needs attention/i)).toBeInTheDocument();
  });

  it("enables Copy and Download buttons when isExportable is true", () => {
    render(
      <PreviewPanel
        previewMarkdown="# Jane Doe"
        exportMarkdown="# Jane Doe"
        isExportable={true}
        totalInvalidItems={0}
        onNavigateToSection={vi.fn()}
        selectedTemplateId="minimal"
        onReset={vi.fn()}
        viewMode="rendered"
        onViewModeChange={vi.fn()}
      />
    );

    const copyBtn = screen.getByRole("button", { name: /Copy/i });
    const downloadBtn = screen.getByRole("button", { name: /Download/i });

    expect(copyBtn).not.toBeDisabled();
    expect(downloadBtn).not.toBeDisabled();
  });

  it("triggers onSelectTemplate when template select dropdown is changed", async () => {
    const user = userEvent.setup();
    const onSelectTemplateMock = vi.fn();

    render(
      <PreviewPanel
        previewMarkdown="# Jane Doe"
        exportMarkdown="# Jane Doe"
        isExportable={true}
        totalInvalidItems={0}
        onNavigateToSection={vi.fn()}
        selectedTemplateId="minimal"
        onSelectTemplate={onSelectTemplateMock}
        onReset={vi.fn()}
        viewMode="rendered"
        onViewModeChange={vi.fn()}
      />
    );

    const select = screen.getByRole("combobox", { name: /Change README Template/i });
    expect(select).toBeInTheDocument();
    await user.selectOptions(select, "centered");

    expect(onSelectTemplateMock).toHaveBeenCalledWith("centered");
  });

  it("opens Reset Confirmation Modal on reset button click", async () => {
    const user = userEvent.setup();
    const onResetMock = vi.fn();

    render(
      <PreviewPanel
        previewMarkdown="# Jane Doe"
        exportMarkdown="# Jane Doe"
        isExportable={true}
        totalInvalidItems={0}
        onNavigateToSection={vi.fn()}
        selectedTemplateId="minimal"
        onReset={onResetMock}
        viewMode="rendered"
        onViewModeChange={vi.fn()}
      />
    );

    const resetTrigger = screen.getByRole("button", {
      name: /Reset Builder Draft/i,
    });
    await user.click(resetTrigger);

    expect(screen.getByText(/Reset Builder Draft\?/i)).toBeInTheDocument();

    const confirmResetBtn = screen.getByRole("button", { name: /Reset Draft/i });
    await user.click(confirmResetBtn);

    expect(onResetMock).toHaveBeenCalledTimes(1);
  });
});
