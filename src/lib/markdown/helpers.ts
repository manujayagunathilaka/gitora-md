/**
 * Checks if a given URL string uses a safe HTTP or HTTPS protocol.
 * Rejects javascript:, data:, vbscript:, file:, and any obfuscated or unsupported schemes.
 */
export function isSafeHttpUrl(url: string): boolean {
  if (typeof url !== "string") return false;

  // Strip control chars, spaces, tabs, and newlines to prevent obfuscation bypasses (e.g. java\nscript:)
  const sanitized = url.replace(/[\s\x00-\x1F\x7F-\x9F]+/g, "");
  if (!sanitized) return false;

  // Reject explicit unsafe schemes in any case
  const lower = sanitized.toLowerCase();
  if (
    lower.startsWith("javascript:") ||
    lower.startsWith("data:") ||
    lower.startsWith("vbscript:") ||
    lower.startsWith("file:")
  ) {
    return false;
  }

  try {
    const parsed = new URL(sanitized);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Normalizes a web URL string, returning the trimmed URL if it uses http/https, or undefined if unsafe/invalid.
 */
export function normalizeWebUrl(url: string): string | undefined {
  if (typeof url !== "string") return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  return isSafeHttpUrl(trimmed) ? trimmed : undefined;
}

/**
 * Validates a plain email address.
 */
export function isValidEmail(email: string): boolean {
  if (typeof email !== "string") return false;
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) return false;
  // Standard email format validation regex
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(trimmed);
}

/**
 * Escapes inline Markdown characters to prevent unintended structural injection.
 */
export function escapeMarkdownInline(text: string): string {
  if (typeof text !== "string") return "";
  return text.replace(/([\\`*_{}\[\]()#<>!|])/g, "\\$1");
}

/**
 * Escapes HTML entity characters (&, <, >, ", ') to prevent HTML injection.
 */
export function escapeHtmlText(text: string): string {
  if (typeof text !== "string") return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Generates a safe Markdown link. If the URL is unsafe, returns only the escaped label.
 */
export function createSafeMarkdownLink(label: string, url: string): string {
  const safeUrl = normalizeWebUrl(url);
  const escapedLabel = escapeMarkdownInline(label);
  if (!safeUrl) return escapedLabel;
  return `[${escapedLabel}](${safeUrl})`;
}

/**
 * Generates a safe mailto Markdown link. If the email is invalid, returns only the escaped label.
 */
export function createSafeMailtoLink(label: string, email: string): string {
  const trimmedEmail = email ? email.trim() : "";
  const escapedLabel = escapeMarkdownInline(label);
  if (!isValidEmail(trimmedEmail)) return escapedLabel;
  return `[${escapedLabel}](mailto:${trimmedEmail})`;
}

/**
 * Normalizes Markdown output:
 * - Converts line endings to LF (\n)
 * - Trims trailing whitespace on each line
 * - Restricts consecutive blank lines to maximum 1 blank line (2 \n)
 * - Ensures exactly one final newline (\n) at the end of non-empty content
 */
export function normalizeMarkdownOutput(markdown: string): string {
  if (typeof markdown !== "string") return "\n";

  // Normalize CRLF / CR to LF
  let normalized = markdown.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  // Trim trailing whitespace from each line
  normalized = normalized
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n");

  // Collapse 3 or more consecutive newlines into 2 (one blank line between blocks)
  normalized = normalized.replace(/\n{3,}/g, "\n\n");

  // Strip leading/trailing blank lines around document
  normalized = normalized.trim();

  if (!normalized) return "\n";
  return normalized + "\n";
}
