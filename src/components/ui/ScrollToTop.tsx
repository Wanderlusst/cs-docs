"use client";

import { useEffect, useState } from "react";
import { cn } from "~/lib/utils";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "group fixed bottom-6 right-6 z-40 rounded-full bg-accent p-3 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl hover:shadow-accent/30",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      )}
      aria-label="Scroll to top"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="10"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeDasharray="63"
          strokeDashoffset="63"
          className="opacity-0 transition-opacity duration-300 group-hover:opacity-40 group-hover:[animation:iconRedraw_0.6s_ease_forwards]"
        />
        <path
          d="M12 16V8M8 12l4-4 4 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className="transition-transform duration-300 group-hover:-translate-y-0.5"
        />
      </svg>
    </button>
  );
}
