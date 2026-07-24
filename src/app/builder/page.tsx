import type { Metadata } from "next";
import { BuilderShell } from "@/components/builder/builder-shell";
import { getTemplate } from "@/templates/registry";

export const metadata: Metadata = {
  title: "README Builder — Gitora.md",
  description: "Customize and generate your GitHub Profile README.",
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
