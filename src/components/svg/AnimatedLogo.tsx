"use client";

import Link from "next/link";
import { cn } from "~/lib/utils";

interface AnimatedLogoProps {
  className?: string;
}

export function AnimatedLogo({ className }: AnimatedLogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "logo-link group relative flex h-9 w-9 shrink-0 items-center justify-center",
        className
      )}
      aria-label="Doc Hub home"
    >
      <div className="absolute inset-0 rounded-lg bg-accent/20 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-9 w-9"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="8"
          className="fill-accent transition-all duration-300 group-hover:fill-blue-500"
        />
        <path
          d="M8 4h4l4 4v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h4z"
          fill="white"
          className="logo-letter transition-transform duration-300 group-hover:scale-105"
          style={{ transformOrigin: "18px 18px" }}
        />
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="8"
          stroke="white"
          strokeWidth="1.5"
          fill="none"
          opacity="0"
          className="logo-ring transition-opacity duration-300 group-hover:opacity-30"
        />
        <path
          d="M2 18h32"
          stroke="url(#logo-shine)"
          strokeWidth="1"
          opacity="0"
          className="logo-shine-line"
        />
        <defs>
          <linearGradient id="logo-shine" x1="0" y1="0" x2="36" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="50%" stopColor="white" stopOpacity="0.8" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </Link>
  );
}
