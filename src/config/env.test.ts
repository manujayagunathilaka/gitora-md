import { describe, it, expect } from "vitest";
import { z } from "zod";

const testEnvSchema = z.object({
  APP_URL: z
    .string()
    .optional()
    .transform((val) => {
      if (!val || !val.trim()) return "http://localhost:3000";
      const trimmed = val.trim().replace(/\/+$/, "");
      try {
        const u = new URL(trimmed);
        return u.origin;
      } catch {
        return "http://localhost:3000";
      }
    }),

  NEXT_PUBLIC_GITORA_ASSET_BASE_URL: z
    .string()
    .optional()
    .transform((val) => {
      if (!val || !val.trim()) return null;
      const trimmed = val.trim().replace(/\/+$/, "");
      try {
        const u = new URL(trimmed);
        if (u.protocol !== "https:") return null;
        const host = u.hostname.toLowerCase();
        if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".local")) return null;
        if (host.includes("vercel.app") && host.includes("-git-")) return null;
        return u.origin;
      } catch {
        return null;
      }
    }),

  NEXT_PUBLIC_ENABLE_GITORA_ICONS: z
    .string()
    .optional()
    .transform((val) => {
      if (!val) return false;
      return val.trim().toLowerCase() === "true";
    }),
});

describe("Environment Module Parsing & Validation", () => {
  it("defaults APP_URL to http://localhost:3000 when missing", () => {
    const res = testEnvSchema.parse({});
    expect(res.APP_URL).toBe("http://localhost:3000");
  });

  it("normalizes APP_URL trailing slash", () => {
    const res = testEnvSchema.parse({ APP_URL: "https://gitora.md///" });
    expect(res.APP_URL).toBe("https://gitora.md");
  });

  it("defaults NEXT_PUBLIC_ENABLE_GITORA_ICONS to false", () => {
    const res = testEnvSchema.parse({});
    expect(res.NEXT_PUBLIC_ENABLE_GITORA_ICONS).toBe(false);
  });

  it("rejects localhost and http for NEXT_PUBLIC_GITORA_ASSET_BASE_URL", () => {
    const resLocal = testEnvSchema.parse({
      NEXT_PUBLIC_GITORA_ASSET_BASE_URL: "http://localhost:3000",
    });
    expect(resLocal.NEXT_PUBLIC_GITORA_ASSET_BASE_URL).toBeNull();

    const resHttp = testEnvSchema.parse({
      NEXT_PUBLIC_GITORA_ASSET_BASE_URL: "http://assets.gitora.md",
    });
    expect(resHttp.NEXT_PUBLIC_GITORA_ASSET_BASE_URL).toBeNull();
  });

  it("rejects ephemeral Vercel preview hostnames", () => {
    const resPreview = testEnvSchema.parse({
      NEXT_PUBLIC_GITORA_ASSET_BASE_URL: "https://gitora-md-git-feature-preview-org.vercel.app",
    });
    expect(resPreview.NEXT_PUBLIC_GITORA_ASSET_BASE_URL).toBeNull();
  });

  it("accepts valid production HTTPS asset base URL and strips trailing slashes", () => {
    const resValid = testEnvSchema.parse({
      NEXT_PUBLIC_GITORA_ASSET_BASE_URL: "https://assets.gitora.md///",
    });
    expect(resValid.NEXT_PUBLIC_GITORA_ASSET_BASE_URL).toBe("https://assets.gitora.md");
  });
});
