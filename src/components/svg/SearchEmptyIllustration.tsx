interface SearchEmptyIllustrationProps {
  className?: string;
}

export function SearchEmptyIllustration({ className }: SearchEmptyIllustrationProps) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="mx-auto h-24 w-24"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="search-empty-grad" x1="0" y1="0" x2="120" y2="120">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <circle
          cx="52"
          cy="52"
          r="28"
          stroke="url(#search-empty-grad)"
          strokeWidth="3"
          fill="none"
          className="svg-search-empty-ring"
        />
        <line
          x1="72"
          y1="72"
          x2="96"
          y2="96"
          stroke="url(#search-empty-grad)"
          strokeWidth="3"
          strokeLinecap="round"
          className="svg-search-empty-handle"
        />
        <path
          d="M40 52h24M52 40v24"
          stroke="#64748B"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.4"
          className="svg-search-empty-cross"
        />
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={20 + i * 40}
            cy={100}
            r="2"
            fill="#3B82F6"
            className="svg-particle"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
