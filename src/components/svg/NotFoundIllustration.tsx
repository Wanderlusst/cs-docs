export function NotFoundIllustration() {
  return (
    <div className="not-found-svg group relative mx-auto mb-8 h-40 w-40">
      <div className="absolute inset-0 rounded-full bg-accent/10 blur-2xl transition-all duration-500 group-hover:bg-accent/20" />

      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full transition-transform duration-500 group-hover:scale-105"
        role="img"
        aria-label="Page not found illustration"
      >
        <defs>
          <linearGradient id="nf-grad" x1="0" y1="0" x2="160" y2="160">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>

        {/* Orbit ring */}
        <circle
          cx="80"
          cy="80"
          r="58"
          stroke="#334155"
          strokeWidth="1"
          strokeDasharray="6 8"
          className="svg-orbit"
        />

        {/* Document */}
        <g className="svg-float-doc transition-transform duration-500 group-hover:-translate-y-1">
          <rect
            x="48"
            y="40"
            width="64"
            height="80"
            rx="6"
            fill="#1E293B"
            stroke="#334155"
            strokeWidth="1.5"
            className="transition-colors duration-300 group-hover:stroke-accent/50"
          />
          <rect x="58" y="56" width="36" height="4" rx="2" fill="#64748B" />
          <rect x="58" y="66" width="44" height="3" rx="1.5" fill="#475569" />
          <rect x="58" y="74" width="32" height="3" rx="1.5" fill="#475569" />
          <rect x="58" y="82" width="40" height="3" rx="1.5" fill="#475569" />
          <text
            x="80"
            y="108"
            textAnchor="middle"
            fill="#3B82F6"
            fontSize="22"
            fontWeight="bold"
            fontFamily="var(--font-manrope), sans-serif"
            className="svg-404-text"
          >
            404
          </text>
        </g>

        {/* Magnifying glass */}
        <g className="svg-float-search transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">
          <circle
            cx="108"
            cy="108"
            r="18"
            stroke="url(#nf-grad)"
            strokeWidth="3"
            fill="none"
            className="svg-search-pulse"
          />
          <line
            x1="122"
            y1="122"
            x2="136"
            y2="136"
            stroke="url(#nf-grad)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M102 108a6 6 0 1 1 12 0"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.5"
            className="svg-search-arc"
          />
        </g>

        {/* Floating particles */}
        {[
          { cx: 30, cy: 50, r: 2 },
          { cx: 130, cy: 45, r: 1.5 },
          { cx: 25, cy: 110, r: 1.5 },
          { cx: 140, cy: 90, r: 2 },
        ].map((p, i) => (
          <circle
            key={i}
            cx={p.cx}
            cy={p.cy}
            r={p.r}
            fill="#3B82F6"
            className="svg-particle"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
