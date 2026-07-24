import type { Metadata } from "next";
import { BuilderShell } from "@/components/builder/builder-shell";
import { getTemplate } from "@/templates/registry";

export const metadata: Metadata = {
  title: "README Builder",
  description:
    "Build and export a professional GitHub Profile README using a guided editor, technology icons, layout controls, and GitHub-style live preview.",
  alternates: {
    canonical: "/builder",
  },
  openGraph: {
    title: "README Builder — Gitora.md",
    description:
      "Build and export a professional GitHub Profile README using a guided editor, technology icons, layout controls, and GitHub-style live preview.",
    url: "/builder",
  },
  twitter: {
    title: "README Builder — Gitora.md",
    description:
      "Build and export a professional GitHub Profile README using a guided editor, technology icons, layout controls, and GitHub-style live preview.",
  },
};

interface BuilderPageProps {
  searchParams: Promise<{ template?: string }>;
}

export default async function BuilderPage({ searchParams }: BuilderPageProps) {
  const params = await searchParams;
  const rawTemplate = params?.template?.trim() || "";
  const validTemplate = getTemplate(rawTemplate);
  const initialTemplateId = validTemplate ? validTemplate.id : undefined;

  return <BuilderShell initialTemplateId={initialTemplateId} />;
}
