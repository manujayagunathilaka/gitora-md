import type { Metadata } from "next";
import { TemplatesGalleryClient } from "@/components/templates/templates-gallery-client";

export const metadata: Metadata = {
  title: "README Templates",
  description:
    "Explore professional GitHub Profile README templates for software engineers, maintainers, portfolio builders, technical professionals, and developer communities.",
  alternates: {
    canonical: "/templates",
  },
  openGraph: {
    title: "README Templates — Gitora.md",
    description:
      "Explore professional GitHub Profile README templates for software engineers, maintainers, portfolio builders, technical professionals, and developer communities.",
    url: "/templates",
  },
  twitter: {
    title: "README Templates — Gitora.md",
    description:
      "Explore professional GitHub Profile README templates for software engineers, maintainers, portfolio builders, technical professionals, and developer communities.",
  },
};

export default function TemplatesPage() {
  return <TemplatesGalleryClient />;
}
