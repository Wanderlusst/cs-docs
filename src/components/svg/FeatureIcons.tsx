import { type ReactNode } from "react";
import { cn } from "~/lib/utils";

type IconType = "zap" | "code" | "search" | "smartphone";

interface FeatureIconProps {
  type: IconType;
  className?: string;
}

export function FeatureIcon({ type, className }: FeatureIconProps) {
  const icons: Record<IconType, React.ReactNode> = {
    zap: <ZapIcon />,
    code: <CodeIcon />,
    search: <SearchIcon />,
    smartphone: <PhoneIcon />,
  };

  return (
    <div
      className={cn(
        "feature-icon-wrap flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-accent/5 text-accent transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/15 group-hover:shadow-lg group-hover:shadow-accent/10",
        className
      )}
    >
      {icons[type]}
    </div>
  );
}

function ZapIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M13 2L4 14h7l-1 8 10-14h-7l0-6z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="svg-icon-stroke"
      />
      <path
        d="M13 2L4 14h7l-1 8 10-14h-7l0-6z"
        fill="currentColor"
        opacity="0"
        className="svg-icon-fill transition-opacity duration-300 group-hover:opacity-20"
      />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M8 6L3 12l5 6M16 6l5 6-5 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="svg-icon-stroke svg-icon-stroke-left"
      />
      <path
        d="M13 4l-2 16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="svg-icon-stroke svg-icon-stroke-right"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <circle
        cx="11"
        cy="11"
        r="6"
        stroke="currentColor"
        strokeWidth="1.5"
        className="svg-icon-stroke svg-search-ring"
      />
      <path
        d="M16 16l5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="svg-icon-stroke svg-search-handle"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <rect
        x="7"
        y="3"
        width="10"
        height="18"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
        className="svg-icon-stroke"
      />
      <line
        x1="10"
        y1="6"
        x2="14"
        y2="6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="svg-phone-notch"
      />
      <circle
        cx="12"
        cy="17"
        r="1"
        fill="currentColor"
        className="svg-phone-btn"
      />
    </svg>
  );
}
