export function DocTitleAccent() {
  return (
    <svg
      className="mb-6 h-1 w-16"
      viewBox="0 0 64 4"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="title-accent" x1="0" y1="0" x2="64" y2="0">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect
        width="64"
        height="4"
        rx="2"
        fill="url(#title-accent)"
        className="svg-title-accent"
      />
    </svg>
  );
}
