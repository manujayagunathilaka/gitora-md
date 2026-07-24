"use client";

import * as React from "react";
import { getTemplate } from "@/templates/registry";

interface TemplateMiniPreviewProps {
  templateId: string;
  className?: string;
}

export function TemplateMiniPreview({ templateId, className = "" }: TemplateMiniPreviewProps) {
  const template = getTemplate(templateId);
  const name = template?.name || "Template";

  return (
    <div
      className={`w-full aspect-[16/10] rounded-md border bg-card p-3 flex flex-col justify-between select-none overflow-hidden text-card-foreground text-[10px] ${className}`}
      aria-label={`${name} Visual Mini Preview`}
    >
      {/* Structural Mock Content based on template identity */}
      {templateId === "minimal" && (
        <div className="space-y-2">
          <div className="border-b pb-1 font-bold text-xs">Alex Morgan</div>
          <div className="text-[9px] text-muted-foreground">Full-Stack Engineer • Colombo, LK</div>
          <div className="pt-1 space-y-1">
            <div className="font-semibold text-[9px]">About</div>
            <div className="h-1.5 w-full bg-muted/50 rounded-xs" />
            <div className="h-1.5 w-3/4 bg-muted/40 rounded-xs" />
          </div>
          <div className="pt-1 space-y-1">
            <div className="font-semibold text-[9px]">Tech Stack</div>
            <div className="text-[9px] font-mono text-muted-foreground">TypeScript, React, Node.js, PostgreSQL</div>
          </div>
        </div>
      )}

      {templateId === "modern" && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-xs">
            <span>Hi, I'm Alex 👋</span>
          </div>
          <div className="p-1 rounded bg-muted/40 text-[9px] italic border-l-2 border-primary">
            Building modern web applications with clean code.
          </div>
          <div className="flex flex-wrap gap-1 pt-1">
            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-mono text-[8px]">TypeScript</span>
            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-mono text-[8px]">React</span>
            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-mono text-[8px]">Next.js</span>
          </div>
          <div className="p-1.5 rounded border bg-muted/20 space-y-1">
            <div className="font-semibold text-[9px]">Gitora.md</div>
            <div className="h-1.5 w-5/6 bg-muted/60 rounded-xs" />
          </div>
        </div>
      )}

      {templateId === "professional" && (
        <div className="space-y-2 font-sans">
          <div className="border-b pb-1">
            <div className="font-bold text-xs tracking-tight uppercase text-foreground">Alex Morgan</div>
            <div className="text-[8px] text-muted-foreground uppercase tracking-widest">Senior Software Engineer</div>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-[9px] uppercase border-b text-muted-foreground">Professional Summary</div>
            <div className="h-1.5 w-full bg-muted/60 rounded-xs" />
            <div className="h-1.5 w-4/5 bg-muted/40 rounded-xs" />
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-[9px] uppercase border-b text-muted-foreground">Core Competencies</div>
            <div className="text-[8px] font-mono text-muted-foreground">Languages: TypeScript, Go, Python</div>
          </div>
        </div>
      )}

      {templateId === "compact" && (
        <div className="space-y-1.5 text-[9px]">
          <div className="font-bold text-xs flex justify-between items-baseline border-b pb-0.5">
            <span>Alex Morgan</span>
            <span className="text-[8px] font-normal text-muted-foreground">DevOps & Cloud</span>
          </div>
          <div className="text-[8px] text-muted-foreground">Fast, minimalist, single-screen profile summary.</div>
          <div className="flex flex-wrap gap-1 font-mono text-[8px]">
            <span>`Docker`</span>
            <span>`K8s`</span>
            <span>`AWS`</span>
            <span>`Go`</span>
          </div>
          <div className="border-t pt-1 text-[8px] text-muted-foreground">
            github.com/alexmorgan • alex@example.com
          </div>
        </div>
      )}

      {templateId === "centered" && (
        <div className="text-center space-y-2 py-1">
          <div className="font-bold text-xs">Alex Morgan</div>
          <div className="text-[8px] text-muted-foreground">Architect & Full-Stack Engineer</div>
          <div className="flex justify-center gap-1.5 pt-1">
            <div className="w-4 h-4 rounded bg-primary/20 flex items-center justify-center font-bold text-[8px]">TS</div>
            <div className="w-4 h-4 rounded bg-primary/20 flex items-center justify-center font-bold text-[8px]">React</div>
            <div className="w-4 h-4 rounded bg-primary/20 flex items-center justify-center font-bold text-[8px]">Go</div>
          </div>
          <div className="border-t pt-1 text-[8px] text-muted-foreground flex justify-center gap-2">
            <span>GitHub</span>
            <span>LinkedIn</span>
            <span>Email</span>
          </div>
        </div>
      )}

      {templateId === "technical" && (
        <div className="space-y-2">
          <div className="p-1.5 rounded bg-muted font-mono text-[8px] border text-green-500">
            $ whoami --role="Systems Engineer"
          </div>
          <div className="space-y-1 font-mono text-[8px]">
            <div className="font-bold text-foreground">### Languages</div>
            <div className="text-muted-foreground">`TypeScript` `Rust` `Go`</div>
          </div>
          <div className="p-1.5 rounded border bg-card space-y-0.5">
            <div className="font-bold text-[8px]">Engineered System #1</div>
            <div className="text-[7px] text-muted-foreground">Distributed KV Store in Rust</div>
          </div>
        </div>
      )}

      {templateId === "creative" && (
        <div className="space-y-2">
          <div className="p-2 rounded-lg bg-gradient-to-r from-primary/10 via-accent/20 to-primary/10 border text-center font-bold text-xs">
            🎨 Alex Morgan's Creative Studio
          </div>
          <div className="p-1.5 rounded-md bg-muted/40 border-l-4 border-amber-500 text-[8px]">
            💡 <strong>Fun Fact:</strong> Built a retro 8-bit game engine in TypeScript.
          </div>
          <div className="p-1.5 rounded border space-y-0.5 bg-card">
            <div className="font-semibold text-[8px]">🚀 Showcase Project</div>
            <div className="h-1.5 w-full bg-muted/60 rounded-xs" />
          </div>
        </div>
      )}

      {templateId === "open-source" && (
        <div className="space-y-2">
          <div className="font-bold text-xs border-b pb-1">⚡ Open Source Maintainer</div>
          <div className="p-1.5 rounded border bg-muted/30 space-y-1">
            <div className="flex justify-between items-center text-[8px] font-mono">
              <span className="font-bold text-primary">gitora-md / gitora-md</span>
              <span className="text-muted-foreground">★ 1.2k</span>
            </div>
            <div className="text-[7px] text-muted-foreground">Open-source GitHub Profile README generator.</div>
          </div>
          <div className="text-[8px] text-muted-foreground">
            🤝 <strong>Looking to collaborate on:</strong> TypeScript CLI tools
          </div>
        </div>
      )}

      {templateId === "portfolio" && (
        <div className="space-y-2">
          <div className="font-bold text-xs border-b pb-1">💼 Featured Projects Showcase</div>
          <div className="grid grid-cols-2 gap-1">
            <div className="p-1 rounded border bg-card space-y-1">
              <div className="font-bold text-[8px]">Project One</div>
              <div className="h-1.5 w-full bg-muted/50 rounded-xs" />
              <div className="text-[7px] font-mono text-primary">[Repo] [Live]</div>
            </div>
            <div className="p-1 rounded border bg-card space-y-1">
              <div className="font-bold text-[8px]">Project Two</div>
              <div className="h-1.5 w-full bg-muted/50 rounded-xs" />
              <div className="text-[7px] font-mono text-primary">[Repo] [Live]</div>
            </div>
          </div>
        </div>
      )}

      {templateId === "community" && (
        <div className="space-y-2">
          <div className="font-bold text-xs">👋 Hi, I'm Alex Morgan</div>
          <div className="text-[8px] text-muted-foreground">Developer Advocate & Educator</div>
          <div className="p-1.5 rounded bg-primary/5 border border-primary/20 space-y-1">
            <div className="font-semibold text-[8px]">🤝 Community & Mentoring</div>
            <div className="text-[7px] text-muted-foreground">- Currently learning: Rust & WebAssembly</div>
          </div>
          <div className="text-[8px] font-mono text-muted-foreground">`TypeScript` `React` `Node.js`</div>
        </div>
      )}

      {/* Mini-Preview Footer Badge */}
      <div className="flex items-center justify-between pt-1 border-t text-[8px] text-muted-foreground font-mono">
        <span>{name}</span>
        <span className="uppercase">{template?.category || "layout"}</span>
      </div>
    </div>
  );
}
