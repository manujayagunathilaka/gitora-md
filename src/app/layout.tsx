import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/app/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { getMetadataBase } from "@/config/env";

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "Gitora.md — GitHub Profile README Builder",
    template: "%s — Gitora.md",
  },
  description:
    "Create professional GitHub Profile READMEs using curated templates, GitHub-style live preview, technology icons, and ready-to-use Markdown export.",
  applicationName: "Gitora.md",
  authors: [{ name: "Gitora.md Team" }],
  generator: "Next.js",
  keywords: [
    "GitHub Profile README",
    "README Generator",
    "GitHub README Builder",
    "Developer Profile",
    "Markdown Generator",
    "GitHub Templates",
    "Open Source Developer Tools",
    "GitHub Profile Generator",
    "README Templates",
    "Gitora.md",
  ],
  referrer: "origin-when-cross-origin",
  creator: "Gitora.md",
  publisher: "Gitora.md",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Gitora.md",
    title: "Gitora.md — GitHub Profile README Builder",
    description:
      "Create a professional GitHub Profile README with curated templates, GitHub-style live preview, technology icons, and Markdown export.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Gitora.md — GitHub Profile README Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gitora.md — GitHub Profile README Builder",
    description:
      "Create a professional GitHub Profile README with templates, live preview, technology icons, and Markdown export.",
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="flex min-h-screen flex-col bg-background text-foreground antialiased"
        suppressHydrationWarning
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring"
        >
          Skip to main content
        </a>
        <Providers>
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
