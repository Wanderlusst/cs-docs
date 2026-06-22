"use client";

import { useState } from "react";
import { cn } from "~/lib/utils";
import type { DiagramNode } from "~/lib/repos";

function Node({ node, depth = 0 }: { node: DiagramNode; depth?: number }) {
  const [open, setOpen] = useState(depth === 0);
  const hasKids = node.children && node.children.length > 0;

  return (
    <div className={cn(depth > 0 && "ml-4 mt-2 border-l border-border pl-4")}>
      <button
        type="button"
        onClick={() => hasKids && setOpen(!open)}
        className={cn(
          "w-full rounded-lg border border-border bg-surface px-4 py-3 text-left",
          hasKids && "cursor-pointer hover:border-white/20 hover:bg-keep-card-hover"
        )}
      >
        <p className="font-medium text-text-primary">
          {node.label}
          {hasKids && (
            <span className="ml-2 text-xs text-text-secondary">
              {open ? "−" : "+"}
            </span>
          )}
        </p>
        {open && (
          <p className="mt-1 text-sm text-text-secondary">{node.description}</p>
        )}
      </button>
      {open &&
        node.children?.map((child) => (
          <Node key={child.id} node={child} depth={depth + 1} />
        ))}
    </div>
  );
}

export function ExpandableDiagram({ root }: { root: DiagramNode; repoName?: string }) {
  return (
    <div className="rounded-lg border border-border p-4">
      <p className="mb-3 text-sm text-text-secondary">
        Click + to expand connections
      </p>
      <Node node={root} />
    </div>
  );
}
