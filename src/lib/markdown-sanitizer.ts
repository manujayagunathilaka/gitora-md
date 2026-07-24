import type { Options as SanitizeOptions } from "rehype-sanitize";

/**
 * Strict custom rehype-sanitize schema for Gitora.md.
 * Allows clean template alignment elements (<h1 align="center">) while stripping
 * scripts, style tags/attributes, event handlers, and unsafe URL protocols (javascript:, data:).
 */
export const SANITIZE_SCHEMA: SanitizeOptions = {
  strip: ["script", "style", "iframe", "object", "embed", "form", "input", "textarea", "button"],
  tagNames: [
    "h1", "h2", "h3", "h4", "p", "div", "span",
    "strong", "em", "del", "blockquote", "code", "pre", "br", "hr",
    "ul", "ol", "li",
    "table", "thead", "tbody", "tr", "th", "td",
    "a", "img",
    "details", "summary",
  ],
  attributes: {
    h1: [["align", "center", "left", "right"]],
    h2: [["align", "center", "left", "right"]],
    h3: [["align", "center", "left", "right"]],
    h4: [["align", "center", "left", "right"]],
    p: [["align", "center", "left", "right"]],
    div: [["align", "center", "left", "right"], "className"],
    span: ["className"],
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "title", "width", "height"],
    th: [["align", "center", "left", "right"]],
    td: [["align", "center", "left", "right"]],
    code: ["className"],
  },
  protocols: {
    href: ["http", "https", "mailto"],
    src: ["https", "http"],
  },
};
