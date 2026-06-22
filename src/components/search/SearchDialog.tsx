"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { cn } from "~/lib/utils";
import { SearchEmptyIllustration } from "~/components/svg/SearchEmptyIllustration";

type SearchIndexItem = {
  slug: string;
  title: string;
  description: string;
  category: string;
  href?: string;
};

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function SearchIconAnimated() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-text-secondary" aria-hidden="true">
      <circle
        cx="9"
        cy="9"
        r="5.5"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        className="search-dialog-ring"
      />
      <line
        x1="13.5"
        y1="13.5"
        x2="17"
        y2="17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ResultIcon() {
  return (
    <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true">
      <path
        d="M3 2h7l3 3v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <path d="M10 2v3h3" stroke="currentColor" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchIndexItem[]>([]);
  const [index, setIndex] = useState<SearchIndexItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (open) {
      fetch("/api/search")
        .then((res) => res.json())
        .then(setIndex)
        .catch(() => setIndex([]));
    } else {
      setQuery("");
      setResults([]);
      setSelectedIndex(0);
    }
  }, [open]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setSelectedIndex(0);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const terms = lowerQuery.split(/\s+/).filter(Boolean);

    const scored = index
      .map((item) => {
        const searchable = `${item.title} ${item.description} ${item.category}`.toLowerCase();
        let score = 0;
        for (const term of terms) {
          if (item.title.toLowerCase().includes(term)) score += 10;
          if (item.description.toLowerCase().includes(term)) score += 5;
          if (item.category.toLowerCase().includes(term)) score += 3;
          if (searchable.includes(term)) score += 1;
        }
        return { item, score };
      })
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map(({ item }) => item);

    setResults(scored);
    setSelectedIndex(0);
  }, [query, index]);

  const navigate = useCallback(
    (item: SearchIndexItem) => {
      onOpenChange(false);
      const path = item.href ?? `/docs/${item.slug}`;
      router.push(path);
    },
    [onOpenChange, router]
  );

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && results[selectedIndex]) {
        e.preventDefault();
        navigate(results[selectedIndex]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, results, selectedIndex, navigate, onOpenChange]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search documentation"
        className="relative z-10 w-full max-w-lg animate-fade-in overflow-hidden rounded-xl border border-border bg-surface shadow-2xl shadow-accent/5"
      >
        {/* Top accent line */}
        <div className="h-0.5 w-full bg-gradient-to-r from-accent via-secondary to-accent" />

        <div className="flex items-center gap-3 border-b border-border px-4">
          <SearchIconAnimated />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search docs... (⌘K)"
            className="flex-1 bg-transparent py-4 text-text-primary placeholder:text-text-secondary focus:outline-none"
          />
          <button
            onClick={() => onOpenChange(false)}
            className="rounded p-1 text-text-secondary transition-colors hover:bg-primary hover:text-text-primary"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {query && results.length === 0 && (
            <div className="px-3 py-6 text-center">
              <SearchEmptyIllustration className="mb-3 opacity-60" />
              <p className="text-sm text-text-secondary">
                No results found for &ldquo;{query}&rdquo;
              </p>
            </div>
          )}

          {results.map((result, i) => (
            <button
              key={result.slug}
              onClick={() => navigate(result)}
              className={cn(
                "group flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left transition-all duration-200",
                i === selectedIndex
                  ? "bg-accent/10 text-accent shadow-sm shadow-accent/5"
                  : "text-text-primary hover:bg-primary hover:translate-x-0.5"
              )}
            >
              <ResultIcon />
              <div>
                <p className="font-medium">{result.title}</p>
                <p className="text-xs text-text-secondary">
                  {result.category} · {result.description}
                </p>
              </div>
              <svg
                viewBox="0 0 16 16"
                className={cn(
                  "ml-auto mt-1 h-4 w-4 shrink-0 transition-all duration-200",
                  i === selectedIndex
                    ? "opacity-60"
                    : "opacity-0 group-hover:opacity-100"
                )}
                aria-hidden="true"
              >
                <path
                  d="M6 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </button>
          ))}

          {!query && (
            <div className="px-3 py-8 text-center">
              <SearchEmptyIllustration className="mb-4 opacity-40" />
              <p className="text-sm text-text-secondary">
                Type to search documentation...
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 border-t border-border bg-primary/30 px-4 py-2 text-xs text-text-secondary">
          <span>
            <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono">↑↓</kbd> navigate
          </span>
          <span>
            <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono">↵</kbd> select
          </span>
          <span>
            <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono">esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
