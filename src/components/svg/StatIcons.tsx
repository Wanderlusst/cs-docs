interface StatIconProps {
  type: "downloads" | "stars" | "users";
}

export function StatIcon({ type }: StatIconProps) {
  if (type === "stars") {
    return (
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <path
          d="M16 4l3.5 8.5L28 14l-7 6.5L23 30l-7-4.5L9 30l2-9.5L4 14l8.5-1.5L16 4z"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="1.5"
          strokeLinejoin="round"
          className="svg-stat-star transition-all duration-300 group-hover:fill-warning/20"
        />
      </svg>
    );
  }

  if (type === "users") {
    return (
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="5"
          stroke="#8B5CF6"
          strokeWidth="1.5"
          fill="none"
          className="svg-stat-user"
        />
        <path
          d="M4 26c0-4.5 3.5-8 8-8s8 3.5 8 8"
          stroke="#8B5CF6"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          className="svg-stat-user-body"
        />
        <circle cx="22" cy="14" r="3.5" stroke="#8B5CF6" strokeWidth="1.5" fill="none" opacity="0.6" />
        <path
          d="M18 26c0-3 2-5.5 5-5.5"
          stroke="#8B5CF6"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
      <path
        d="M16 6v14M16 24v2"
        stroke="#3B82F6"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="svg-stat-arrow"
      />
      <path
        d="M10 14l6 6 6-6"
        stroke="#3B82F6"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="svg-stat-download"
      />
      <rect
        x="6"
        y="6"
        width="20"
        height="20"
        rx="4"
        stroke="#3B82F6"
        strokeWidth="1.5"
        fill="none"
        opacity="0.3"
        className="transition-opacity duration-300 group-hover:opacity-60"
      />
    </svg>
  );
}
