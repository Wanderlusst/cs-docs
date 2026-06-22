export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Gradient orbs */}
      <div className="svg-orb svg-orb-1 absolute -left-32 top-20 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
      <div className="svg-orb svg-orb-2 absolute -right-24 top-40 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
      <div className="svg-orb svg-orb-3 absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-success/10 blur-3xl" />

      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="hero-grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-border"
            />
          </pattern>
          <radialGradient id="grid-fade" cx="50%" cy="30%" r="60%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="grid-mask">
            <rect width="100%" height="100%" fill="url(#grid-fade)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#hero-grid)"
          mask="url(#grid-mask)"
          className="svg-grid-drift"
        />
      </svg>

      {/* Floating connection nodes */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M100,200 Q400,100 700,220 T1100,180"
          fill="none"
          stroke="url(#line-grad)"
          strokeWidth="1.5"
          className="svg-draw-line"
        />
        <path
          d="M80,380 Q350,300 650,400 T1050,350"
          fill="none"
          stroke="url(#line-grad)"
          strokeWidth="1"
          className="svg-draw-line svg-draw-line-delay"
        />

        {[
          { cx: 100, cy: 200, delay: "0s" },
          { cx: 700, cy: 220, delay: "0.5s" },
          { cx: 1100, cy: 180, delay: "1s" },
          { cx: 650, cy: 400, delay: "0.3s" },
          { cx: 1050, cy: 350, delay: "0.8s" },
        ].map((node, i) => (
          <g key={i} className="svg-node" style={{ animationDelay: node.delay }}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r="20"
              fill="#3B82F6"
              opacity="0.08"
              className="svg-node-pulse"
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r="4"
              fill="#3B82F6"
              className="svg-node-core"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
