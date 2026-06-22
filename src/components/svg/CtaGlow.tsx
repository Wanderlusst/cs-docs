export function CtaGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl" aria-hidden="true">
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="cta-border-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        <rect
          x="1"
          y="1"
          width="98%"
          height="98%"
          rx="15"
          fill="none"
          stroke="url(#cta-border-grad)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          className="svg-cta-border"
        />
      </svg>
      <div className="cta-shimmer absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  );
}
