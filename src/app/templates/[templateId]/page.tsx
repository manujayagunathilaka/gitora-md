import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getTemplateDetailData, getTemplateStaticParams } from "@/lib/template-detail-helpers";
import { TemplateDetailPreview } from "@/components/templates/template-detail-preview";
import { ChevronRight, ArrowLeft, CheckCircle2 } from "lucide-react";

interface PageProps {
  params: Promise<{ templateId: string }>;
}

export function generateStaticParams() {
  return getTemplateStaticParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { templateId } = await params;
  const data = getTemplateDetailData(templateId);
  if (!data) return {};

  const pageTitle = `${data.name} README Template`;
  const canonicalUrl = `/templates/${data.id}`;

  return {
    title: pageTitle,
    description: data.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${pageTitle} — Gitora.md`,
      description: data.description,
      url: canonicalUrl,
    },
    twitter: {
      title: `${pageTitle} — Gitora.md`,
      description: data.description,
    },
  };
}

export default async function TemplateDetailPage({ params }: PageProps) {
  const { templateId } = await params;
  const data = getTemplateDetailData(templateId);

  if (!data) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl space-y-8">
      {/* Accessible Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/templates" className="hover:text-foreground transition-colors">
          Templates
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="font-medium text-foreground" aria-current="page">
          {data.name}
        </span>
      </nav>

      {/* Header Section */}
      <div className="space-y-4 border-b pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs uppercase font-semibold tracking-wider text-accent-fg bg-accent-subtle/30 px-2 py-0.5 rounded border border-accent-emphasis/20">
                {data.category}
              </span>
              {data.tags.map((tag) => (
                <span key={tag} className="text-[11px] font-mono bg-muted px-2 py-0.5 rounded text-muted-foreground">
                  #{tag}
                </span>
              ))}
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{data.name} Template</h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-2xl">{data.description}</p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/templates"
              className="inline-flex items-center text-xs font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-2 border rounded-md"
            >
              <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Back to Templates
            </Link>
          </div>
        </div>

        {/* Intended Audience & Key Features Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-3 rounded-md bg-muted/40 text-xs space-y-1">
            <span className="font-semibold text-foreground">Target Audience:</span>
            <p className="text-muted-foreground">{data.audience}</p>
          </div>
          <div className="p-3 rounded-md bg-muted/40 text-xs space-y-1">
            <span className="font-semibold text-foreground">Key Highlights:</span>
            <ul className="grid grid-cols-1 gap-1 text-muted-foreground pt-0.5">
              {data.features.map((feat) => (
                <li key={feat} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-emerald-500 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Main Interactive Template Detail Preview */}
      <main className="space-y-6">
        <TemplateDetailPreview data={data} />
      </main>
    </div>
  );
}
