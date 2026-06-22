"use client";

import { useEffect, useRef } from "react";
import mermaid from "mermaid";

interface MermaidDiagramProps {
  chart: string;
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: "dark",
      themeVariables: {
        primaryColor: "#1E293B",
        primaryTextColor: "#F1F5F9",
        primaryBorderColor: "#334155",
        lineColor: "#3B82F6",
        secondaryColor: "#0F172A",
        tertiaryColor: "#334155",
      },
    });

    if (ref.current) {
      const id = `mermaid-${Math.random().toString(36).slice(2)}`;
      mermaid
        .render(id, chart.trim())
        .then(({ svg }) => {
          if (ref.current) ref.current.innerHTML = svg;
        })
        .catch(() => {
          if (ref.current) {
            ref.current.innerHTML = `<pre class="text-red-400 text-sm">Failed to render diagram</pre>`;
          }
        });
    }
  }, [chart]);

  return (
    <div
      ref={ref}
      className="my-6 flex justify-center overflow-x-auto rounded-lg border border-border bg-surface p-6"
      aria-label="Mermaid diagram"
    />
  );
}
