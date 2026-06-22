"use client";

import { cn } from "~/lib/utils";

export function HeroIllustration({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "group relative mx-auto mt-16 max-w-2xl transition-transform duration-500 hover:scale-[1.02]",
        className
      )}
    >
      <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-accent/20 via-secondary/10 to-accent/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

      <svg
        viewBox="0 0 560 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full drop-shadow-2xl"
        role="img"
        aria-label="Documentation portal preview"
      >
        <defs>
          <linearGradient id="window-grad" x1="0" y1="0" x2="560" y2="340">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="accent-line" x1="0" y1="0" x2="200" y2="0">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Window frame */}
        <rect
          x="20"
          y="20"
          width="520"
          height="300"
          rx="12"
          fill="url(#window-grad)"
          stroke="#334155"
          strokeWidth="1.5"
          className="transition-all duration-300 group-hover:stroke-accent/50"
        />

        {/* Title bar */}
        <rect x="20" y="20" width="520" height="36" rx="12" fill="#0F172A" />
        <rect x="20" y="44" width="520" height="12" fill="#0F172A" />
        <circle cx="44" cy="38" r="5" fill="#EF4444" className="svg-dot" />
        <circle cx="62" cy="38" r="5" fill="#F59E0B" className="svg-dot svg-dot-delay-1" />
        <circle cx="80" cy="38" r="5" fill="#10B981" className="svg-dot svg-dot-delay-2" />

        {/* Sidebar */}
        <rect x="20" y="56" width="120" height="264" fill="#0F172A" opacity="0.5" />
        <rect
          x="32"
          y="76"
          width="80"
          height="8"
          rx="4"
          fill="#334155"
          className="svg-sidebar-item"
        />
        <rect
          x="32"
          y="96"
          width="64"
          height="6"
          rx="3"
          fill="#3B82F6"
          opacity="0.8"
          className="svg-sidebar-active"
        />
        <rect x="32" y="114" width="72" height="6" rx="3" fill="#334155" className="svg-sidebar-item svg-sidebar-item-2" />
        <rect x="32" y="132" width="56" height="6" rx="3" fill="#334155" className="svg-sidebar-item svg-sidebar-item-3" />

        {/* Content area */}
        <rect x="152" y="72" width="180" height="10" rx="5" fill="#F1F5F9" opacity="0.9" className="svg-content-line" />
        <rect x="152" y="94" width="140" height="6" rx="3" fill="#64748B" className="svg-content-line svg-content-line-2" />

        {/* Code block */}
        <rect
          x="152"
          y="118"
          width="360"
          height="120"
          rx="8"
          fill="#0F172A"
          stroke="#334155"
          strokeWidth="1"
          className="transition-colors duration-300 group-hover:stroke-accent/40"
        />
        <rect x="164" y="130" width="48" height="5" rx="2.5" fill="#3B82F6" opacity="0.7" />
        <rect x="220" y="130" width="32" height="5" rx="2.5" fill="#64748B" opacity="0.5" />

        {/* Animated code lines */}
        {[
          { y: 148, w: 200, color: "#8B5CF6", delay: "0s" },
          { y: 162, w: 280, color: "#3B82F6", delay: "0.15s" },
          { y: 176, w: 160, color: "#10B981", delay: "0.3s" },
          { y: 190, w: 240, color: "#F1F5F9", delay: "0.45s" },
          { y: 204, w: 120, color: "#F59E0B", delay: "0.6s" },
        ].map((line, i) => (
          <rect
            key={i}
            x="164"
            y={line.y}
            width={line.w}
            height="5"
            rx="2.5"
            fill={line.color}
            opacity="0.6"
            className="svg-code-line"
            style={{ animationDelay: line.delay }}
          />
        ))}

        {/* Blinking cursor */}
        <rect
          x="290"
          y="204"
          width="2"
          height="14"
          fill="#3B82F6"
          className="svg-cursor-blink"
        />

        {/* Search bar floating */}
        <g className="svg-float-badge transition-transform duration-300 group-hover:-translate-y-1">
          <rect x="380" y="250" width="120" height="32" rx="16" fill="#1E293B" stroke="#3B82F6" strokeWidth="1" opacity="0.95" />
          <circle cx="398" cy="266" r="6" stroke="#3B82F6" strokeWidth="1.5" fill="none" />
          <line x1="402" y1="270" x2="406" y2="274" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="414" y="262" width="48" height="5" rx="2.5" fill="#64748B" />
          <rect x="460" y="258" width="28" height="16" rx="4" fill="#0F172A" stroke="#334155" strokeWidth="0.5" />
          <text x="466" y="269" fill="#64748B" fontSize="7" fontFamily="monospace">
            ⌘K
          </text>
        </g>

        {/* Accent glow line */}
        <rect
          x="152"
          y="56"
          width="3"
          height="264"
          fill="url(#accent-line)"
          opacity="0"
          className="svg-accent-bar transition-opacity duration-500 group-hover:opacity-100"
          filter="url(#glow)"
        />
      </svg>
    </div>
  );
}
