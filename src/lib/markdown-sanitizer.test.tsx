import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { GitHubMarkdownPreview } from "@/components/preview/github-markdown-preview";

describe("Markdown Sanitizer Pipeline", () => {
  it("allows safe alignment HTML tags like h1 align=center", () => {
    render(<GitHubMarkdownPreview content='<h1 align="center">Alex Morgan</h1>' />);
    const heading = screen.getByRole("heading", { name: "Alex Morgan", level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveAttribute("align", "center");
  });

  it("strips script tags and malicious code", () => {
    const { container } = render(
      <GitHubMarkdownPreview content='<script>alert("xss")</script><h1>Safe Title</h1>' />
    );
    expect(container.querySelector("script")).toBeNull();
    expect(screen.getByRole("heading", { name: "Safe Title", level: 1 })).toBeInTheDocument();
  });

  it("strips iframe, object, embed, and style tags", () => {
    const { container } = render(
      <GitHubMarkdownPreview content='<iframe src="https://example.com"></iframe><object data="evil.swf"></object><embed src="evil.swf" /><style>body { color: red; }</style>' />
    );
    expect(container.querySelector("iframe")).toBeNull();
    expect(container.querySelector("object")).toBeNull();
    expect(container.querySelector("embed")).toBeNull();
    expect(container.querySelector("style")).toBeNull();
  });

  it("strips javascript: and mixed-case unsafe protocols in links", () => {
    const { container } = render(
      <GitHubMarkdownPreview content='<a href="javascript:alert(1)">Click 1</a><a href="JavaSCRIPT:alert(2)">Click 2</a><a href="data:text/html,evil">Click 3</a><a href="vbscript:msgbox(1)">Click 4</a>' />
    );
    const links = container.querySelectorAll("a");
    links.forEach((link) => {
      expect(link.getAttribute("href")).toBeNull();
    });
  });

  it("strips style attributes and event handler attributes", () => {
    render(<GitHubMarkdownPreview content='<p style="color:red" onclick="alert(1)" onerror="alert(2)">Paragraph Text</p>' />);
    const p = screen.getByText("Paragraph Text");
    expect(p).not.toHaveAttribute("style");
    expect(p).not.toHaveAttribute("onclick");
    expect(p).not.toHaveAttribute("onerror");
  });

  it("allows safe HTTPS links, mailto links, and safe HTTPS image attributes", () => {
    const { container } = render(
      <GitHubMarkdownPreview content='[GitHub](https://github.com/alexmorgan) • [Email](mailto:alex@example.com)\n\n<img src="https://img.shields.io/badge/react-blue" alt="React" width="100" height="20" />' />
    );
    const githubLink = screen.getByRole("link", { name: "GitHub" });
    expect(githubLink).toHaveAttribute("href", "https://github.com/alexmorgan");

    const emailLink = screen.getByRole("link", { name: "Email" });
    expect(emailLink).toHaveAttribute("href", "mailto:alex@example.com");

    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    expect(img).toHaveAttribute("src", "https://img.shields.io/badge/react-blue");
    expect(img).toHaveAttribute("width", "100");
    expect(img).toHaveAttribute("height", "20");
  });
});
