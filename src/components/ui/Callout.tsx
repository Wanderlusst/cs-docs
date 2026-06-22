import { type ReactNode } from "react";
import { cn } from "~/lib/utils";

type CalloutType = "info" | "warning" | "success" | "error";

const config: Record<
  CalloutType,
  { border: string; bg: string; iconColor: string; icon: ReactNode }
> = {
  info: {
    border: "border-l-blue-500",
    bg: "bg-blue-500/10",
    iconColor: "text-blue-400",
    icon: (
      <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <line x1="10" y1="9" x2="10" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="10" cy="6.5" r="0.75" fill="currentColor" />
      </svg>
    ),
  },
  warning: {
    border: "border-l-amber-500",
    bg: "bg-amber-500/10",
    iconColor: "text-amber-400",
    icon: (
      <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
        <path d="M10 3L2 17h16L10 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
        <line x1="10" y1="8" x2="10" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="10" cy="14.5" r="0.75" fill="currentColor" />
      </svg>
    ),
  },
  success: {
    border: "border-l-emerald-500",
    bg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
    icon: (
      <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M6.5 10l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" className="callout-check" />
      </svg>
    ),
  },
  error: {
    border: "border-l-red-500",
    bg: "bg-red-500/10",
    iconColor: "text-red-400",
    icon: (
      <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <line x1="7" y1="7" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="13" y1="7" x2="7" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
};

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}

export function Callout({ type = "info", title, children }: CalloutProps) {
  const style = config[type];

  return (
    <div
      className={cn(
        "group/callout my-6 flex gap-3 rounded-r-lg border-l-4 p-4 transition-all duration-300 hover:shadow-md",
        style.border,
        style.bg,
        type === "info" && "hover:shadow-blue-500/5",
        type === "warning" && "hover:shadow-amber-500/5",
        type === "success" && "hover:shadow-emerald-500/5",
        type === "error" && "hover:shadow-red-500/5"
      )}
    >
      <div className={cn("shrink-0 transition-transform duration-300 group-hover/callout:scale-110", style.iconColor)}>
        {style.icon}
      </div>
      <div className="min-w-0">
        {title && (
          <p className="mb-1 font-semibold text-text-primary">{title}</p>
        )}
        <div className="text-sm text-text-secondary [&>p]:m-0">{children}</div>
      </div>
    </div>
  );
}
