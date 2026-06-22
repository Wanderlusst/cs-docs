import Link from "next/link";
import { Home, Search } from "lucide-react";
import { PageShell } from "~/components/layout/PageShell";
import { popularPages } from "~/lib/config";
import { NotFoundIllustration } from "~/components/svg/NotFoundIllustration";

export default function NotFound() {
  return (
    <PageShell>
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
        <div className="animate-page max-w-lg text-center">
          <NotFoundIllustration />
          <h1 className="mb-4 font-heading text-4xl font-bold text-text-primary">
            Page not found
          </h1>
          <p className="mb-8 text-text-secondary">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved. Try searching or visit one of our popular pages.
          </p>

          <Link
            href="/search"
            className="group mb-8 flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-left text-text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
          >
            <Search className="h-5 w-5 shrink-0 transition-colors duration-300 group-hover:text-accent" />
            <span>Search documentation...</span>
            <kbd className="ml-auto rounded border border-border px-1.5 py-0.5 font-mono text-xs transition-colors duration-300 group-hover:border-accent/50">
              ⌘K
            </kbd>
          </Link>

          <div className="mb-8">
            <p className="mb-3 text-sm font-medium text-text-secondary">
              Popular pages
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {popularPages.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-md hover:shadow-accent/10"
                >
                  {page.title}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-accent transition-all duration-300 hover:gap-3 hover:underline"
          >
            <Home className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
