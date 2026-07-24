"use client";

import * as React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import { SANITIZE_SCHEMA } from "@/lib/markdown-sanitizer";
import "github-markdown-css/github-markdown.css";

interface GitHubMarkdownPreviewProps {
  content: string;
  className?: string;
}

export function GitHubMarkdownPreview({ content, className = "" }: GitHubMarkdownPreviewProps) {
  return (
    <div className={`markdown-body ${className}`} style={{ backgroundColor: "transparent", color: "inherit" }}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, [rehypeSanitize, SANITIZE_SCHEMA]]}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
