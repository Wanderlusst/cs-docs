"use client";

import { useEffect, useState } from "react";
import { cn } from "~/lib/utils";
import type { TocItem } from "~/lib/docs";

interface TableOfContentsProps {
  items: TocItem[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -80% 0px", threshold: 0 }
    );

    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  const activeIndex = items.findIndex((item) => item.id === activeId);

  return (
    <aside className="hidden w-56 shrink-0 xl:block">
      <div className="sticky top-24">
        <div className="mb-3 flex items-center gap-2">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-accent" aria-hidden="true">
            <path
              d="M2 4h12M2 8h8M2 12h10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="svg-toc-icon"
            />
          </svg>
          <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
            On this page
          </p>
        </div>

        <div className="relative">
          {/* Progress track */}
          <div className="absolute bottom-0 left-0 top-0 w-0.5 rounded-full bg-border" />
          {activeIndex >= 0 && items.length > 1 && (
            <div
              className="absolute left-0 w-0.5 rounded-full bg-gradient-to-b from-accent to-secondary transition-all duration-300"
              style={{
                top: `${(activeIndex / (items.length - 1)) * 100}%`,
                height: `${100 / items.length}%`,
                minHeight: "12px",
              }}
            />
          )}

          <ul className="relative space-y-1 border-l border-transparent">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={cn(
                    "group/toc block border-l-2 py-1.5 text-sm transition-all duration-200",
                    item.level === 3 ? "pl-6" : "pl-4",
                    activeId === item.id
                      ? "border-accent font-medium text-accent"
                      : "border-transparent text-text-secondary hover:translate-x-0.5 hover:border-border hover:text-text-primary"
                  )}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(item.id)?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                >
                  <span className="relative">
                    {item.title}
                    {activeId === item.id && (
                      <span className="absolute -left-1 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-accent" />
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
