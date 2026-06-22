import Link from "next/link";
import { siteConfig } from "~/lib/config";
import type { DocMeta } from "~/lib/docs";
import { cn } from "~/lib/utils";

interface DocPaginationProps {
  prev: DocMeta | null;
  next: DocMeta | null;
}

function PaginationArrow({ direction }: { direction: "left" | "right" }) {
  const path = direction === "left" ? "M10 4l-6 6 6 6" : "M6 4l6 6-6 6";
  return (
    <svg
      viewBox="0 0 16 16"
      className={cn(
        "h-5 w-5 shrink-0 text-text-secondary transition-all duration-300 group-hover:text-accent",
        direction === "left"
          ? "group-hover:-translate-x-0.5"
          : "group-hover:translate-x-0.5"
      )}
      aria-hidden="true"
    >
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="group-hover:[stroke-dasharray:24] group-hover:[stroke-dashoffset:0] [stroke-dasharray:24] [stroke-dashoffset:0]"
      />
    </svg>
  );
}

export function DocPagination({ prev, next }: DocPaginationProps) {
  return (
    <div className="mt-12 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
      {prev ? (
        <Link
          href={`/docs/${prev.slug}`}
          className="group flex items-center gap-3 rounded-lg border border-border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface hover:shadow-lg hover:shadow-accent/5"
        >
          <PaginationArrow direction="left" />
          <div>
            <p className="text-xs text-text-secondary">Previous</p>
            <p className="font-medium text-text-primary transition-colors duration-300 group-hover:text-accent">
              {prev.title}
            </p>
          </div>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={`/docs/${next.slug}`}
          className="group flex items-center justify-end gap-3 rounded-lg border border-border p-4 text-right transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface hover:shadow-lg hover:shadow-accent/5 sm:col-start-2"
        >
          <div>
            <p className="text-xs text-text-secondary">Next</p>
            <p className="font-medium text-text-primary transition-colors duration-300 group-hover:text-accent">
              {next.title}
            </p>
          </div>
          <PaginationArrow direction="right" />
        </Link>
      ) : null}
    </div>
  );
}

interface EditOnGitHubProps {
  slug: string;
}

export function EditOnGitHub({ slug }: EditOnGitHubProps) {
  const url = `${siteConfig.githubEditBase}/${slug}.mdx`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-8 inline-flex items-center gap-2 text-sm text-text-secondary transition-all duration-300 hover:gap-3 hover:text-accent"
    >
      <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
        <path
          d="M6 2H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9M9 2h5v5M12 9L6 15"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </svg>
      Edit this page on GitHub
    </a>
  );
}

interface DocMetaBarProps {
  readTime: string;
}

export function DocMetaBar({ readTime }: DocMetaBarProps) {
  return (
    <div className="mb-8 flex items-center gap-4 text-sm text-text-secondary">
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3" fill="none" />
          <path d="M8 5v3.5l2.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none" className="svg-clock-hand" />
        </svg>
        <span>{readTime}</span>
      </div>
      <span className="h-1 w-1 rounded-full bg-border" />
      <span className="text-xs uppercase tracking-wider">Documentation</span>
    </div>
  );
}

interface BreadcrumbsProps {
  items: { title: string; href: string }[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-text-secondary">
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center gap-1">
            {i > 0 && (
              <svg viewBox="0 0 8 12" className="h-3 w-2 text-border" aria-hidden="true">
                <path d="M2 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
              </svg>
            )}
            {i === items.length - 1 ? (
              <span className="text-text-primary">{item.title}</span>
            ) : (
              <Link
                href={item.href}
                className="transition-colors duration-200 hover:text-accent"
              >
                {item.title}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
