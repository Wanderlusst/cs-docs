"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import {
  piperRepos,
  categoryMeta,
  getAllCategories,
  type RepoCategory,
} from "~/lib/repos";
import { KeepCard } from "~/components/piper/KeepCard";
import { PageShell } from "~/components/layout/PageShell";
import { siteConfig } from "~/lib/config";
import { cn } from "~/lib/utils";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<RepoCategory | "all">("all");
  const [search, setSearch] = useState("");
  const categories = getAllCategories();

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return piperRepos.filter((repo) => {
      const matchCat = activeCategory === "all" || repo.category === activeCategory;
      const matchSearch =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        repo.tagline.toLowerCase().includes(q) ||
        repo.aiSummary.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  return (
    <PageShell>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-4 font-heading text-2xl font-bold text-text-primary">
            {siteConfig.name}
          </h1>
          <div className="rounded-lg border border-border bg-surface px-4 py-3">
            <div className="relative">
              <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
              <input
                type="search"
                placeholder="Search repos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent py-1 pl-7 text-sm text-text-primary placeholder:text-text-secondary focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              activeCategory === "all"
                ? "bg-[#e8eaed] text-[#202124]"
                : "bg-surface text-text-secondary hover:bg-keep-card-hover hover:text-text-primary"
            )}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                activeCategory === cat
                  ? "bg-[#e8eaed] text-[#202124]"
                  : "bg-surface text-text-secondary hover:bg-keep-card-hover hover:text-text-primary"
              )}
            >
              {categoryMeta[cat].label}
            </button>
          ))}
        </div>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {filtered.map((repo) => (
            <div key={repo.slug} className="mb-4">
              <Link href={`/repos/${repo.slug}`}>
                <KeepCard repo={repo} />
              </Link>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-sm text-text-secondary">No repos found.</p>
        )}
      </div>
    </PageShell>
  );
}
