"use client";

import { useEffect } from "react";
import { ExternalLink, X } from "lucide-react";
import type { PiperRepo } from "~/lib/repos";
import { categoryMeta } from "~/lib/repos";
import { getKeepColor } from "~/lib/keep-colors";
import { ExpandableDiagram } from "~/components/piper/ExpandableDiagram";

interface RepoDetailPanelProps {
  repo: PiperRepo | null;
  onClose: () => void;
}

export function RepoDetailPanel({ repo, onClose }: RepoDetailPanelProps) {
  useEffect(() => {
    if (!repo) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [repo, onClose]);

  if (!repo) return null;

  const { bg, accent, label } = getKeepColor(repo.category);
  const catLabel = categoryMeta[repo.category]?.label ?? label;

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto p-4 pt-20 sm:p-8 sm:pt-24">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="relative w-full max-w-2xl rounded-2xl shadow-2xl"
        style={{ backgroundColor: bg }}
        role="dialog"
        aria-modal="true"
        aria-label={repo.name}
      >
        {/* Header */}
        <div className="p-6 pb-4">
          <div className="mb-3 flex items-start justify-between gap-4">
            <div>
              <span
                className="text-[10px] font-semibold uppercase tracking-wider"
                style={{ color: accent }}
              >
                {label}
              </span>
              <h2 className="mt-1 font-heading text-2xl font-bold text-white">
                {repo.name}
              </h2>
              <p className="mt-1 text-sm text-white/70">{repo.tagline}</p>
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {repo.githubUrl && (
            <a
              href={repo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm hover:underline"
              style={{ color: accent }}
            >
              GitHub <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>

        {/* Body — white/dark inner panel for readability */}
        <div className="mx-4 mb-4 space-y-5 rounded-xl bg-primary p-5 sm:mx-6 sm:mb-6">
          <section>
            <h3 className="mb-2 text-sm font-semibold text-text-primary">Overview</h3>
            <p className="text-sm leading-relaxed text-text-secondary">{repo.aiSummary}</p>
          </section>

          <section>
            <h3 className="mb-2 text-sm font-semibold text-text-primary">How it works</h3>
            <p className="whitespace-pre-line text-sm leading-relaxed text-text-secondary">
              {repo.howItWorks.replace(/\*\*/g, "").replace(/`/g, "")}
            </p>
          </section>

          <section>
            <h3 className="mb-2 text-sm font-semibold text-text-primary">Architecture</h3>
            <ExpandableDiagram root={repo.diagram} />
          </section>

          <section>
            <h3 className="mb-2 text-sm font-semibold text-text-primary">URLs & Deploy Hooks</h3>
            <div className="space-y-3">
              {repo.deployments.map((d, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border bg-surface/50 p-3"
                >
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium capitalize text-text-primary">
                      {d.label ?? d.env}
                    </span>
                    {d.type === "hook" && (
                      <span className="rounded bg-warning/10 px-1.5 py-0.5 text-[10px] text-warning">
                        deploy hook
                      </span>
                    )}
                  </div>
                  {d.warning && (
                    <p className="mb-2 text-xs text-warning">⚠ {d.warning}</p>
                  )}
                  {d.type === "hook" ? (
                    <p className="break-all font-mono text-xs text-text-secondary select-all">
                      {d.url}
                    </p>
                  ) : (
                    <a
                      href={d.url.startsWith("http") ? d.url : `https://${d.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 break-all text-sm text-accent hover:underline"
                    >
                      {d.url}
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="mb-2 text-sm font-semibold text-text-primary">Env sheet</h3>
            <a
              href={repo.envSheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-accent hover:underline"
            >
              Open env doc
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}
