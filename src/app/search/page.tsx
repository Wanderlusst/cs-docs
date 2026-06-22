"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { PageShell } from "~/components/layout/PageShell";
import { highlightMatch } from "~/lib/utils";
import { SearchEmptyIllustration } from "~/components/svg/SearchEmptyIllustration";

type SearchResult = {
  slug: string;
  title: string;
  description: string;
  category: string;
  snippet: string;
  href?: string;
};

function SearchSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="animate-pulse rounded-lg border border-border bg-surface p-5"
        >
          <div className="mb-3 h-4 w-1/3 rounded bg-border" />
          <div className="h-3 w-full rounded bg-border/60" />
          <div className="mt-2 h-3 w-2/3 rounded bg-border/40" />
        </div>
      ))}
    </div>
  );
}

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState<SearchResult[]>([]);
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    fetch(`/api/search?q=${encodeURIComponent(query)}`)
      .then((res) => res.json())
      .then(setResults)
      .catch(() => setResults([]))
      .finally(() => setLoading(false));
  }, [query]);

  const categories = [
    "all",
    ...Array.from(new Set(results.map((r) => r.category))),
  ];

  const filtered =
    category === "all"
      ? results
      : results.filter((r) => r.category === category);

  return (
    <div className="animate-page mx-auto max-w-3xl px-4 py-12">
      <div className="mb-8">
        <h1 className="mb-2 font-heading text-3xl font-bold text-text-primary">
          Search Results
        </h1>
        <div className="h-1 w-12 rounded-full bg-gradient-to-r from-accent to-secondary" />
      </div>

      {query ? (
        <p className="mb-8 text-text-secondary">
          {loading
            ? "Searching..."
            : `${filtered.length} result${filtered.length !== 1 ? "s" : ""} for "${query}"`}
        </p>
      ) : (
        <div className="mb-8 text-center">
          <SearchEmptyIllustration className="mb-4 opacity-50" />
          <p className="text-text-secondary">
            Enter a search term using the search bar or press ⌘K
          </p>
        </div>
      )}

      {categories.length > 1 && query && !loading && (
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3 py-1 text-sm transition-all duration-200 ${
                category === cat
                  ? "bg-accent text-white shadow-md shadow-accent/20"
                  : "bg-surface text-text-secondary hover:-translate-y-0.5 hover:text-text-primary hover:shadow-sm"
              }`}
            >
              {cat === "all" ? "All" : cat}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <SearchSkeleton />
      ) : (
        <div className="space-y-4">
          {filtered.map((result) => (
            <Link
              key={result.slug}
              href={result.href ?? `/repos/${result.slug}`}
              className="group block rounded-lg border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
            >
              <div className="mb-2 flex items-center gap-2">
                <svg viewBox="0 0 16 16" className="h-4 w-4 text-accent" aria-hidden="true">
                  <path
                    d="M3 2h7l3 3v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    fill="none"
                    className="transition-all duration-300 group-hover:fill-accent/10"
                  />
                  <path d="M10 2v3h3" stroke="currentColor" strokeWidth="1.2" fill="none" />
                </svg>
                <h2
                  className="font-semibold text-text-primary transition-colors duration-300 group-hover:text-accent"
                  dangerouslySetInnerHTML={{
                    __html: highlightMatch(result.title, query),
                  }}
                />
                <span className="ml-auto rounded-full bg-primary px-2.5 py-0.5 text-xs text-text-secondary">
                  {result.category}
                </span>
              </div>
              <p
                className="text-sm text-text-secondary"
                dangerouslySetInnerHTML={{
                  __html: highlightMatch(result.snippet, query),
                }}
              />
              <div className="mt-3 flex items-center gap-1 text-xs text-accent opacity-0 transition-all duration-300 group-hover:opacity-100">
                <span>Read doc</span>
                <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                  <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                </svg>
              </div>
            </Link>
          ))}

          {query && !loading && filtered.length === 0 && (
            <div className="rounded-lg border border-border bg-surface p-12 text-center">
              <SearchEmptyIllustration className="mb-4" />
              <p className="text-text-secondary">
                No results found. Try different keywords.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <PageShell>
      <Suspense fallback={<SearchSkeleton />}>
        <SearchResults />
      </Suspense>
    </PageShell>
  );
}
