import { describe, it, expect } from "vitest";
import { metadata as rootMetadata } from "./layout";
import { metadata as templatesMetadata } from "./templates/page";
import { metadata as builderMetadata } from "./builder/page";
import { generateMetadata as generateTemplateDetailMetadata } from "./templates/[templateId]/page";
import { getMetadataBase } from "@/config/env";

describe("Root & Route Social Sharing Metadata QA", () => {
  it("root layout metadata has valid production metadataBase without localhost", () => {
    const metadataBase = rootMetadata.metadataBase;
    expect(metadataBase).toBeDefined();
    expect(metadataBase?.toString()).not.toContain("localhost");
    expect(metadataBase?.toString()).toBe("https://gitora-md.vercel.app/");
  });

  it("root layout metadata contains full Open Graph and Twitter summary_large_image specs", () => {
    expect(rootMetadata.title).toEqual({
      default: "Gitora.md — GitHub Profile README Builder",
      template: "%s — Gitora.md",
    });
    expect(rootMetadata.description).toContain("Create professional GitHub Profile READMEs");
    expect(rootMetadata.applicationName).toBe("Gitora.md");
    expect(rootMetadata.alternates?.canonical).toBe("/");

    // Open Graph
    const og = rootMetadata.openGraph as Record<string, unknown>;
    expect(og?.type).toBe("website");
    expect(og?.siteName).toBe("Gitora.md");
    expect(og?.url).toBe("/");
    expect(og?.title).toBe("Gitora.md — GitHub Profile README Builder");
    expect(og?.images).toEqual([
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Gitora.md — GitHub Profile README Builder",
      },
    ]);

    // Twitter
    const twitter = rootMetadata.twitter as Record<string, unknown>;
    expect(twitter?.card).toBe("summary_large_image");
    expect(twitter?.title).toBe("Gitora.md — GitHub Profile README Builder");
    expect(twitter?.images).toEqual(["/twitter-image"]);

    // Robots
    expect(rootMetadata.robots).toEqual({
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    });
  });

  it("templates page metadata has correct canonical URL, title, and Open Graph tags", () => {
    expect(templatesMetadata.title).toBe("README Templates");
    expect(templatesMetadata.alternates?.canonical).toBe("/templates");
    const og = templatesMetadata.openGraph as Record<string, unknown>;
    expect(og?.url).toBe("/templates");
    const tw = templatesMetadata.twitter as Record<string, unknown>;
    expect(tw?.title).toBe("README Templates — Gitora.md");
  });

  it("builder page metadata has correct canonical URL, title, and Open Graph tags", () => {
    expect(builderMetadata.title).toBe("README Builder");
    expect(builderMetadata.alternates?.canonical).toBe("/builder");
    const og = builderMetadata.openGraph as Record<string, unknown>;
    expect(og?.url).toBe("/builder");
    const tw = builderMetadata.twitter as Record<string, unknown>;
    expect(tw?.title).toBe("README Builder — Gitora.md");
  });

  it("generateMetadata for dynamic template detail routes produces template-specific metadata", async () => {
    const minimalMeta = await generateTemplateDetailMetadata({
      params: Promise.resolve({ templateId: "minimal" }),
    });
    expect(minimalMeta.title).toBe("Minimal README Template");
    expect(minimalMeta.alternates?.canonical).toBe("/templates/minimal");
    const og = minimalMeta.openGraph as Record<string, unknown>;
    expect(og?.url).toBe("/templates/minimal");

    const invalidMeta = await generateTemplateDetailMetadata({
      params: Promise.resolve({ templateId: "unknown-nonexistent-id" }),
    });
    expect(invalidMeta).toEqual({});
  });

  it("getMetadataBase fallback avoids localhost and returns clean URL origin", () => {
    const base = getMetadataBase();
    expect(base.origin).toBe("https://gitora-md.vercel.app");
    expect(base.toString()).not.toContain("localhost");
  });
});
