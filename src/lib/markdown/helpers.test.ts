import { describe, it, expect } from "vitest";
import {
  isSafeHttpUrl,
  normalizeWebUrl,
  isValidEmail,
  escapeMarkdownInline,
  escapeHtmlText,
  createSafeMarkdownLink,
  createSafeMailtoLink,
  normalizeMarkdownOutput,
} from "./helpers";

describe("isSafeHttpUrl", () => {
  it("allows valid http and https URLs", () => {
    expect(isSafeHttpUrl("https://github.com/username")).toBe(true);
    expect(isSafeHttpUrl("http://example.com/project")).toBe(true);
    expect(isSafeHttpUrl("  https://example.com  ")).toBe(true);
  });

  it("rejects unsafe schemes including mixed-case and whitespace-obfuscated forms", () => {
    expect(isSafeHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpUrl("JavaScripT:alert(1)")).toBe(false);
    expect(isSafeHttpUrl("java\nscript:alert(1)")).toBe(false);
    expect(isSafeHttpUrl("data:text/html;base64,123")).toBe(false);
    expect(isSafeHttpUrl("dAtA:text/html")).toBe(false);
    expect(isSafeHttpUrl("vbscript:msgbox(1)")).toBe(false);
    expect(isSafeHttpUrl("vBsCrIpT:msgbox(1)")).toBe(false);
    expect(isSafeHttpUrl("file:///etc/passwd")).toBe(false);
    expect(isSafeHttpUrl("fIlE:///etc/passwd")).toBe(false);
  });

  it("rejects mailto and non-web URLs from web URL checks", () => {
    expect(isSafeHttpUrl("mailto:user@example.com")).toBe(false);
    expect(isSafeHttpUrl("ftp://files.example.com")).toBe(false);
  });
});

describe("normalizeWebUrl", () => {
  it("trims whitespace and returns valid URL", () => {
    expect(normalizeWebUrl("  https://github.com  ")).toBe("https://github.com");
  });

  it("returns undefined for empty or invalid URLs", () => {
    expect(normalizeWebUrl("")).toBeUndefined();
    expect(normalizeWebUrl("   ")).toBeUndefined();
    expect(normalizeWebUrl("javascript:alert(1)")).toBeUndefined();
  });
});

describe("isValidEmail", () => {
  it("validates proper email formats", () => {
    expect(isValidEmail("user@example.com")).toBe(true);
    expect(isValidEmail("  dev.person@sub.domain.org  ")).toBe(true);
  });

  it("rejects invalid email formats", () => {
    expect(isValidEmail("plainaddress")).toBe(false);
    expect(isValidEmail("@missingusername.com")).toBe(false);
    expect(isValidEmail("user@.com")).toBe(false);
    expect(isValidEmail("user@domain..com")).toBe(false);
  });
});

describe("escapeMarkdownInline", () => {
  it("escapes special Markdown inline characters", () => {
    expect(escapeMarkdownInline("[Link](https://example.com) *bold* _italic_ # Title")).toBe(
      "\\[Link\\]\\(https://example.com\\) \\*bold\\* \\_italic\\_ \\# Title"
    );
  });
});

describe("escapeHtmlText", () => {
  it("escapes HTML entity characters", () => {
    expect(escapeHtmlText('<script>alert("XSS & test")</script>')).toBe(
      "&lt;script&gt;alert(&quot;XSS &amp; test&quot;)&lt;/script&gt;"
    );
  });
});

describe("createSafeMarkdownLink & createSafeMailtoLink", () => {
  it("creates valid Markdown link for safe web URLs", () => {
    expect(createSafeMarkdownLink("GitHub", "https://github.com")).toBe(
      "[GitHub](https://github.com)"
    );
  });

  it("omits clickable link when web URL is unsafe or mailto", () => {
    expect(createSafeMarkdownLink("Click Here", "javascript:alert(1)")).toBe(
      "Click Here"
    );
    expect(createSafeMarkdownLink("Email Me", "mailto:test@example.com")).toBe(
      "Email Me"
    );
  });

  it("creates mailto link only for valid emails", () => {
    expect(createSafeMailtoLink("Contact", "dev@example.com")).toBe(
      "[Contact](mailto:dev@example.com)"
    );
    expect(createSafeMailtoLink("Contact", "invalid-email")).toBe("Contact");
  });
});

describe("normalizeMarkdownOutput", () => {
  it("normalizes CRLF to LF, trims trailing line spaces, collapses extra blank lines, and ensures single final newline", () => {
    const raw = "Header  \r\n\r\n\r\nLine 1   \r\n\r\n\r\nLine 2\r\n\r\n";
    const normalized = normalizeMarkdownOutput(raw);
    expect(normalized).toBe("Header\n\nLine 1\n\nLine 2\n");
  });
});
