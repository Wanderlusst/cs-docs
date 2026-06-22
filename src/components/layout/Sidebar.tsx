"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Layers,
  Rocket,
  Server,
} from "lucide-react";
import { navigation, type NavItem } from "~/lib/config";
import { cn } from "~/lib/utils";
import { NavFileIcon } from "~/components/svg/NavFileIcon";

const iconMap: Record<string, React.ReactNode> = {
  "All Repos": <Rocket className="h-4 w-4" />,
  Website: <Layers className="h-4 w-4" />,
  Taxonomy: <Layers className="h-4 w-4" />,
  AI: <Server className="h-4 w-4" />,
  API: <Server className="h-4 w-4" />,
  Infra: <Server className="h-4 w-4" />,
  Mobile: <Rocket className="h-4 w-4" />,
  Docs: <BookOpen className="h-4 w-4" />,
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filter: string;
  onFilterChange: (value: string) => void;
}

function NavLink({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  onNavigate: () => void;
}) {
  if (!item.href) return null;
  const isActive = pathname === item.href;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={cn(
        "group/nav flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-all duration-200 ease-out",
        isActive
          ? "border-l-[3px] border-accent bg-accent/10 pl-[9px] font-medium text-accent shadow-sm shadow-accent/5"
          : "border-l-[3px] border-transparent text-text-secondary hover:translate-x-0.5 hover:bg-surface hover:text-accent"
      )}
    >
      <NavFileIcon active={isActive} />
      {item.title}
    </Link>
  );
}

function NavSection({
  section,
  pathname,
  filter,
  onNavigate,
}: {
  section: NavItem;
  pathname: string;
  filter: string;
  onNavigate: () => void;
}) {
  const filteredItems =
    section.items?.filter((item) =>
      item.title.toLowerCase().includes(filter.toLowerCase())
    ) ?? [];

  const hasActiveChild = filteredItems.some((item) => item.href === pathname);
  const [isExpanded, setIsExpanded] = useState(
    hasActiveChild || filter.length > 0
  );

  useEffect(() => {
    if (hasActiveChild) setIsExpanded(true);
  }, [hasActiveChild]);

  if (filter && filteredItems.length === 0) return null;

  return (
    <div className="mb-2">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wider text-text-secondary transition-all duration-200 hover:bg-surface/50 hover:text-text-primary"
      >
        {iconMap[section.title] || <BookOpen className="h-4 w-4" />}
        <span className="flex-1 text-left">{section.title}</span>
        {isExpanded ? (
          <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300" />
        )}
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-out",
          isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="mt-1 space-y-0.5 pl-2">
          {filteredItems.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              pathname={pathname}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Sidebar({
  isOpen,
  onClose,
  filter,
  onFilterChange,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={cn(
          "fixed left-0 top-16 z-50 h-[calc(100vh-4rem)] w-[280px] border-r border-border bg-primary transition-transform duration-300 ease-out lg:static lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          <div className="border-b border-border p-4 lg:hidden">
            <input
              type="search"
              placeholder="Filter navigation..."
              value={filter}
              onChange={(e) => onFilterChange(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>
          <nav
            className="flex-1 overflow-y-auto p-4"
            aria-label="Documentation navigation"
          >
            {navigation.map((section) => (
              <NavSection
                key={section.title}
                section={section}
                pathname={pathname}
                filter={filter}
                onNavigate={onClose}
              />
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
