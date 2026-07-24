import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TemplateDetailPreview } from "./template-detail-preview";
import { getTemplateDetailData } from "@/lib/template-detail-helpers";

describe("TemplateDetailPreview Client Component", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  const minimalData = getTemplateDetailData("minimal")!;

  it("renders sample profile content in Rendered view mode by default", () => {
    render(<TemplateDetailPreview data={minimalData} />);
    expect(screen.getByRole("heading", { name: "Alex Morgan", level: 1 })).toBeInTheDocument();
    expect(screen.getByText(/GitHub-style preview/i)).toBeInTheDocument();
    expect(localStorage.length).toBe(0);
  });

  it("switches to Source mode displaying read-only generated sample Markdown", () => {
    render(<TemplateDetailPreview data={minimalData} />);
    const sourceTab = screen.getByRole("tab", { name: /Source/i });
    fireEvent.click(sourceTab);

    const textarea = screen.getByLabelText(/Sample Template Markdown Source Output/i) as HTMLTextAreaElement;
    expect(textarea).toBeInTheDocument();
    expect(textarea.value).toContain("# Alex Morgan");
    expect(textarea).toHaveAttribute("readonly");
    expect(localStorage.length).toBe(0);
  });

  it("switches between Wide and Narrow preview width simulation modes", () => {
    render(<TemplateDetailPreview data={minimalData} />);
    const narrowBtn = screen.getByRole("radio", { name: /Narrow Preview Mode/i });
    fireEvent.click(narrowBtn);
    expect(narrowBtn).toHaveAttribute("aria-checked", "true");

    const wideBtn = screen.getByRole("radio", { name: /Wide Preview Mode/i });
    fireEvent.click(wideBtn);
    expect(wideBtn).toHaveAttribute("aria-checked", "true");
  });

  it("provides Use This Template link routing to builder with template query parameter", () => {
    render(<TemplateDetailPreview data={minimalData} />);
    const ctaLink = screen.getByRole("link", { name: /Use This Template/i });
    expect(ctaLink).toHaveAttribute("href", "/builder?template=minimal");
  });
});
