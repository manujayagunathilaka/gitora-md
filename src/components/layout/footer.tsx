import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t py-6 md:py-0 bg-background">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row px-4">
        <p className="text-sm text-muted-foreground text-center md:text-left">
          Built with Next.js & Tailwind CSS. Open source under MIT License.
        </p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link href="/builder" className="hover:underline">
            Builder
          </Link>
          <Link href="/templates" className="hover:underline">
            Templates
          </Link>
          <a
            href="https://github.com/YOUR_USERNAME/gitora-md"
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
