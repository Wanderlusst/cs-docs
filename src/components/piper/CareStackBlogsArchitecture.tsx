"use client";

import { useMemo, useState } from "react";
import {
  ARCH_VIEW_H,
  ARCH_VIEW_W,
  CARESTACK_BLOGS_EDGES,
  CARESTACK_BLOGS_NODES,
  getConnectedEdges,
  getNodeById,
  type ArchNode,
  type ArchNodeType,
} from "~/lib/carestack-blogs-architecture";

const NODE_W = 96;
const NODE_H = 40;

const typeColors: Record<ArchNodeType, string> = {
  root: "#e8eaed",
  cms: "#bdc1c6",
  pages: "#9aa0a6",
  data: "#80868b",
  deploy: "#5f6368",
  analytics: "#80868b",
  folder: "#9aa0a6",
  api: "#bdc1c6",
};

function edgePath(from: ArchNode, to: ArchNode): string {
  const x1 = from.x;
  const y1 = from.y + NODE_H / 2 - 2;
  const x2 = to.x;
  const y2 = to.y - NODE_H / 2 + 2;
  const midY = (y1 + y2) / 2;
  return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
}

function DetailPanel({ node }: { node: ArchNode }) {
  const edges = getConnectedEdges(node.id);

  return (
    <div className="animate-fade-in space-y-2 p-3">
      <div>
        <p className="text-[10px] uppercase tracking-wider text-text-secondary">
          {node.type}
        </p>
        <h4 className="font-heading text-sm font-semibold text-text-primary">
          {node.label}
        </h4>
        {node.path && (
          <code className="mt-0.5 block truncate text-[10px] text-text-secondary">
            {node.path}
          </code>
        )}
      </div>

      <p className="line-clamp-2 text-xs leading-relaxed text-text-secondary">
        {node.summary}
      </p>

      {node.flow && (
        <p className="text-[11px] text-text-primary">
          <span className="text-text-secondary">Flow: </span>
          {node.flow}
        </p>
      )}

      {edges.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {edges.map((e, i) => {
            const otherId = e.from === node.id ? e.to : e.from;
            const other = getNodeById(otherId);
            if (!other) return null;
            return (
              <span
                key={i}
                className="rounded border border-border px-1.5 py-0.5 text-[9px] text-text-secondary"
              >
                → {other.label}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function CareStackBlogsArchitecture() {
  const [activeId, setActiveId] = useState("root");
  const [hoverId, setHoverId] = useState<string | null>(null);

  const activeNode = getNodeById(activeId) ?? CARESTACK_BLOGS_NODES[0];
  const highlightId = hoverId ?? activeId;

  const highlightedEdges = useMemo(() => {
    const set = new Set<string>();
    getConnectedEdges(highlightId).forEach((e) =>
      set.add(`${e.from}-${e.to}`)
    );
    return set;
  }, [highlightId]);

  const isNodeLit = (nodeId: string) =>
    nodeId === highlightId ||
    getConnectedEdges(highlightId).some(
      (e) => e.from === nodeId || e.to === nodeId
    );

  return (
    <div className="flex h-full min-h-[calc(100vh-5rem)] flex-col overflow-hidden rounded-lg border border-border bg-surface">
      <div className="shrink-0 border-b border-border px-4 py-3">
        <h3 className="text-sm font-semibold text-text-primary">Architecture</h3>
        <p className="text-xs text-text-secondary">
          Hover or click nodes — trace data flow
        </p>
      </div>

      <div className="relative min-h-0 flex-1 bg-[#202124]">
        <svg
          className="h-full w-full"
          viewBox={`0 0 ${ARCH_VIEW_W} ${ARCH_VIEW_H}`}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="CareStack blogs repository architecture diagram"
        >
          <defs>
            <filter id="arch-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Edges — behind nodes */}
          <g className="arch-edges">
            {CARESTACK_BLOGS_EDGES.map((edge, i) => {
              const from = getNodeById(edge.from);
              const to = getNodeById(edge.to);
              if (!from || !to) return null;
              const key = `${edge.from}-${edge.to}`;
              const lit = highlightedEdges.has(key);
              const path = edgePath(from, to);

              return (
                <g key={key}>
                  <path
                    d={path}
                    fill="none"
                    stroke="#5f6368"
                    strokeWidth={3}
                    strokeOpacity={0.25}
                  />
                  <path
                    d={path}
                    fill="none"
                    stroke={lit ? "#e8eaed" : "#9aa0a6"}
                    strokeWidth={lit ? 2.5 : 1.5}
                    strokeOpacity={lit ? 1 : 0.75}
                    className={lit ? "arch-edge-lit" : "arch-edge"}
                    filter={lit ? "url(#arch-glow)" : undefined}
                  />
                  {lit && edge.label && (
                    <text
                      x={(from.x + to.x) / 2}
                      y={(from.y + to.y) / 2}
                      textAnchor="middle"
                      className="fill-[#e8eaed] text-[8px] font-medium"
                      style={{ fontSize: 8 }}
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Node glow rings */}
          {CARESTACK_BLOGS_NODES.map((node) => {
            const lit = isNodeLit(node.id);
            const isActive = node.id === activeId;
            if (!lit && !isActive) return null;
            return (
              <circle
                key={`glow-${node.id}`}
                cx={node.x}
                cy={node.y}
                r={isActive ? 36 : 30}
                className={isActive ? "arch-node-glow fill-white/[0.04] stroke-white/20" : "fill-white/[0.04] stroke-white/10"}
                strokeWidth={1}
              />
            );
          })}

          {/* Interactive nodes */}
          {CARESTACK_BLOGS_NODES.map((node) => {
            const isActive = node.id === activeId;
            const isHover = node.id === hoverId;
            const lit = isNodeLit(node.id);
            const x = node.x - NODE_W / 2;
            const y = node.y - NODE_H / 2;

            return (
              <g
                key={node.id}
                transform={`translate(${x}, ${y})`}
                className="cursor-pointer"
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setHoverId(node.id)}
                onMouseLeave={() => setHoverId(null)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(node.id);
                  }
                }}
              >
                <rect
                  width={NODE_W}
                  height={NODE_H}
                  rx={6}
                  fill={isActive ? "#3c4043" : lit ? "#35363a" : "#303134"}
                  stroke={
                    isActive ? "#e8eaed" : isHover ? "#bdc1c6" : "#5f6368"
                  }
                  strokeWidth={isActive ? 2 : 1}
                  className="transition-all duration-200"
                />
                <rect
                  x={8}
                  y={7}
                  width={14}
                  height={2}
                  rx={1}
                  fill={typeColors[node.type]}
                />
                <text
                  x={NODE_W / 2}
                  y={NODE_H / 2 + 4}
                  textAnchor="middle"
                  fill={isActive || isHover ? "#e8eaed" : "#bdc1c6"}
                  style={{ fontSize: 9, fontWeight: 500 }}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="shrink-0 border-t border-border bg-primary/40">
        <DetailPanel node={activeNode} />
      </div>

      <div className="flex shrink-0 flex-wrap gap-2 border-t border-border px-3 py-2">
        {(
          [
            ["cms", "CMS"],
            ["pages", "Pages"],
            ["data", "Data"],
            ["api", "API"],
            ["deploy", "Deploy"],
          ] as const
        ).map(([type, label]) => (
          <span
            key={type}
            className="flex items-center gap-1 text-[9px] text-text-secondary"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: typeColors[type] }}
            />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
