import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  CheckCircle2,
  FileCode,
  Layout,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16 py-12 md:py-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 flex flex-col items-center justify-center text-center gap-6">
        <div className="inline-flex items-center gap-2 rounded-full border bg-muted/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          100% Free & Open Source GitHub Profile Generator
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl max-w-4xl leading-tight">
          Craft Your Perfect GitHub Profile README Effortlessly
        </h1>

        <p className="text-lg text-muted-foreground max-w-2xl">
          Gitora.md guides developers through creating clean, modern, and accessible GitHub Profile READMEs without writing Markdown manually.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button asChild size="lg" className="h-12 px-6 text-base">
            <Link href="/builder">
              Build Your README <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button asChild variant="outline" size="lg" className="h-12 px-6 text-base">
            <Link href="/templates">Explore Templates</Link>
          </Button>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="container mx-auto px-4 py-8 border-y bg-muted/20">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-2xl font-bold sm:text-3xl tracking-tight">How It Works</h2>
          <p className="text-sm text-muted-foreground">
            Generate your GitHub Profile README in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center space-y-3 rounded-lg border bg-card p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg">
              1
            </div>
            <h3 className="font-semibold text-lg">Enter Your Details</h3>
            <p className="text-xs text-muted-foreground">
              Fill in your basic information, bio, skills, tools, featured projects, and social links.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-3 rounded-lg border bg-card p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg">
              2
            </div>
            <h3 className="font-semibold text-lg">Select a Template</h3>
            <p className="text-xs text-muted-foreground">
              Choose from Minimal, Modern, or Centered design layouts. Preview updates live in real-time.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-3 rounded-lg border bg-card p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg">
              3
            </div>
            <h3 className="font-semibold text-lg">Export README.md</h3>
            <p className="text-xs text-muted-foreground">
              Copy the generated Markdown directly to your clipboard or download your ready-to-use README.md.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="container mx-auto px-4 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold sm:text-3xl tracking-tight">Why Choose Gitora.md?</h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">
            Designed specifically for developers who want clean, secure, and compatible READMEs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="rounded-lg border p-6 space-y-3 bg-card">
            <ShieldCheck className="h-8 w-8 text-primary" />
            <h3 className="font-semibold text-base">Privacy First</h3>
            <p className="text-xs text-muted-foreground">
              All profile data is stored locally in your browser localStorage. No servers, databases, or tracking.
            </p>
          </div>

          <div className="rounded-lg border p-6 space-y-3 bg-card">
            <Zap className="h-8 w-8 text-primary" />
            <h3 className="font-semibold text-base">Live Preview</h3>
            <p className="text-xs text-muted-foreground">
              Instant rendered preview and raw Markdown source view updated as you type.
            </p>
          </div>

          <div className="rounded-lg border p-6 space-y-3 bg-card">
            <CheckCircle2 className="h-8 w-8 text-primary" />
            <h3 className="font-semibold text-base">GitHub Compatible</h3>
            <p className="text-xs text-muted-foreground">
              Generated output strictly follows standard GitHub Flavored Markdown rules.
            </p>
          </div>

          <div className="rounded-lg border p-6 space-y-3 bg-card">
            <FileCode className="h-8 w-8 text-primary" />
            <h3 className="font-semibold text-base">Pure & Lightweight</h3>
            <p className="text-xs text-muted-foreground">
              Clean generated Markdown with zero unnecessary bloat, trackers, or broken image URLs.
            </p>
          </div>
        </div>
      </section>

      {/* Open Source CTA Banner */}
      <section className="container mx-auto px-4">
        <div className="rounded-xl border bg-card p-8 md:p-12 text-center space-y-6 max-w-4xl mx-auto shadow-sm">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold sm:text-3xl">Open Source & Community Driven</h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              Gitora.md is licensed under MIT. Contributions, bug reports, and template ideas are always welcome on GitHub.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="default">
              <Link href="/builder">
                Start Building Now <Layout className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="default">
              <a
                href="https://github.com/manujayagunathilaka/gitora-md"
                target="_blank"
                rel="noreferrer"
              >
                <svg className="mr-2 h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                View on GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
