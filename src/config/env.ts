import { z } from "zod";

const envSchema = z.object({
  APP_URL: z
    .string()
    .optional()
    .transform((val) => {
      if (!val || !val.trim()) return "https://gitora-md.vercel.app";
      const trimmed = val.trim().replace(/\/+$/, "");
      try {
        const u = new URL(trimmed);
        if (u.hostname.toLowerCase() === "localhost" || u.hostname === "127.0.0.1") {
          return u.origin;
        }
        return u.origin;
      } catch {
        return "https://gitora-md.vercel.app";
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
        if (host.includes("vercel.app") && host.includes("-git-")) return null; // Reject ephemeral preview deployment hostnames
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

export type EnvConfig = {
  APP_URL: string;
  NEXT_PUBLIC_GITORA_ASSET_BASE_URL: string | null;
  NEXT_PUBLIC_ENABLE_GITORA_ICONS: boolean;
  isGitoraIconsAvailable: boolean;
};

export function getEnv(): EnvConfig {
  const parsed = envSchema.parse({
    APP_URL: process.env.APP_URL,
    NEXT_PUBLIC_GITORA_ASSET_BASE_URL: process.env.NEXT_PUBLIC_GITORA_ASSET_BASE_URL,
    NEXT_PUBLIC_ENABLE_GITORA_ICONS: process.env.NEXT_PUBLIC_ENABLE_GITORA_ICONS,
  });

  const isGitoraIconsAvailable =
    parsed.NEXT_PUBLIC_ENABLE_GITORA_ICONS && parsed.NEXT_PUBLIC_GITORA_ASSET_BASE_URL !== null;

  return {
    ...parsed,
    isGitoraIconsAvailable,
  };
}

export function getMetadataBase(): URL {
  const currentAppUrl = env.APP_URL;
  if (!currentAppUrl || currentAppUrl.includes("localhost") || currentAppUrl.includes("127.0.0.1")) {
    return new URL("https://gitora-md.vercel.app");
  }
  try {
    return new URL(currentAppUrl);
  } catch {
    return new URL("https://gitora-md.vercel.app");
  }
}

export const env = getEnv();
