"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  GitBranch,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { siteConfig } from "~/lib/config";
import { cn } from "~/lib/utils";
import { SearchDialog } from "~/components/search/SearchDialog";

interface HeaderProps {
  onMenuToggle: () => void;
  isMenuOpen: boolean;
}

export function Header({ onMenuToggle, isMenuOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("theme") as "dark" | "light" | null;
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const initial = stored || (prefersDark ? "dark" : "light");
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
    document.documentElement.classList.toggle("light", initial === "light");
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.classList.toggle("light", next === "light");
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-50 h-16 w-full border-b border-border bg-primary/95 backdrop-blur-sm transition-shadow duration-200",
          scrolled && "shadow-header"
        )}
      >
        <div className="mx-auto flex h-full max-w-[1600px] items-center gap-4 px-4 lg:px-6">
          <button
            onClick={onMenuToggle}
            className="rounded-lg p-2 text-text-secondary hover:bg-surface hover:text-text-primary lg:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/"
              className="font-heading text-sm font-semibold text-text-primary hover:text-text-secondary"
            >
              {siteConfig.name}
            </Link>
          </div>

          <button
            onClick={() => setSearchOpen(true)}
            className="mx-auto flex max-w-sm flex-1 items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-secondary hover:bg-surface/80"
          >
            <Search className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="ml-auto hidden rounded border border-border px-1.5 py-0.5 font-mono text-xs sm:inline">
              ⌘K
            </kbd>
          </button>

          <div className="flex shrink-0 items-center gap-1">
            <button
              onClick={toggleTheme}
              className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-surface hover:text-text-primary"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-surface hover:text-text-primary"
              aria-label="Bitbucket workspace"
            >
              <GitBranch className="h-5 w-5" />
            </a>
          </div>
        </div>
      </header>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
