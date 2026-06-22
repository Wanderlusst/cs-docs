"use client";

import type { PiperRepo } from "~/lib/repos";
import { categoryMeta } from "~/lib/repos";
import { getKeepColor } from "~/lib/keep-colors";

interface KeepCardProps {
  repo: PiperRepo;
}

export function KeepCard({ repo }: KeepCardProps) {
  const { bg } = getKeepColor(repo.category);
  const catLabel = categoryMeta[repo.category]?.label ?? repo.category;
  const previewUrl =
    repo.productionUrl ??
    repo.deployments.find((d) => d.type === "site")?.url;

  return (
    <article
      className="group block w-full break-inside-avoid rounded-lg border border-white/[0.06] p-4 text-left transition-all duration-200 hover:border-white/12 hover:brightness-110"
      style={{ backgroundColor: bg }}
    >
      <div className="mb-1 flex items-center gap-2">
        <p className="text-[10px] font-medium uppercase tracking-wider text-[#9aa0a6]">
          {catLabel}
        </p>
        {repo.label && (
          <span className="rounded bg-white/[0.08] px-1.5 py-0.5 text-[10px] text-[#bdc1c6]">
            {repo.label}
          </span>
        )}
      </div>

      <h3 className="mb-2 font-heading text-base font-semibold text-[#e8eaed] group-hover:underline">
        {repo.name}
      </h3>
      <p className="mb-3 text-sm leading-snug text-[#bdc1c6]">{repo.tagline}</p>

      {previewUrl && !previewUrl.includes("api.vercel.com") && (
        <p className="mb-2 truncate text-xs text-[#9aa0a6] underline decoration-white/10">
          {previewUrl.replace(/^https?:\/\//, "")}
        </p>
      )}

      <p className="text-xs text-[#80868b]">
        {repo.deployments.filter((d) => d.type === "hook").length} deploy hook
        {repo.deployments.filter((d) => d.type === "hook").length !== 1 ? "s" : ""}
      </p>

      <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2">
        <span className="text-[10px] text-[#80868b]">{repo.owner}</span>
        <span className="text-xs text-[#9aa0a6] opacity-0 transition-opacity group-hover:opacity-100">
          Open →
        </span>
      </div>
    </article>
  );
}
