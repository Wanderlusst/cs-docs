"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { PiperRepo } from "~/lib/repos";
import { categoryMeta } from "~/lib/repos";
import { getKeepColor } from "~/lib/keep-colors";
import { ExpandableDiagram } from "~/components/piper/ExpandableDiagram";
import { EnvSheetLink } from "~/components/piper/RepoCard";
import { DeployHookActions } from "~/components/piper/DeployHookActions";
import { CredentialsSection } from "~/components/piper/CredentialsSection";
import { MediaSection } from "~/components/piper/MediaSection";
import { CareStackBlogsArchitecture } from "~/components/piper/CareStackBlogsArchitecture";

interface RepoDetailViewProps {
  repo: PiperRepo;
  backHref?: string;
}

function RepoContentSections({
  repo,
  siteLinks,
  hooks,
  showGenericDiagram,
}: {
  repo: PiperRepo;
  siteLinks: PiperRepo["deployments"];
  hooks: PiperRepo["deployments"];
  showGenericDiagram: boolean;
}) {
  return (
    <>
      {repo.media && repo.media.length > 0 && <MediaSection items={repo.media} />}

      {repo.credentials && repo.credentials.length > 0 && (
        <CredentialsSection credentials={repo.credentials} />
      )}

      <section>
        <h2 className="mb-3 text-lg font-semibold text-text-primary">Overview</h2>
        <p className="leading-relaxed text-text-secondary">{repo.aiSummary}</p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-text-primary">How it works</h2>
        <p className="whitespace-pre-line leading-relaxed text-text-secondary">
          {repo.howItWorks.replace(/\*\*/g, "").replace(/`/g, "")}
        </p>
      </section>

      {showGenericDiagram && (
        <section>
          <h2 className="mb-3 text-lg font-semibold text-text-primary">Architecture</h2>
          <ExpandableDiagram root={repo.diagram} />
        </section>
      )}

      {siteLinks.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold text-text-primary">Live URLs</h2>
          <div className="space-y-3">
            {siteLinks.map((d, i) => (
              <div
                key={i}
                className="flex flex-col gap-1 rounded-lg border border-border bg-primary p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm font-medium text-text-primary">
                  {d.label ?? d.env}
                </span>
                <a
                  href={d.url.startsWith("http") ? d.url : `https://${d.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 break-all text-sm text-text-primary underline decoration-white/20 hover:decoration-white/50"
                >
                  {d.url}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {hooks.length > 0 && (
        <section>
          <h2 className="mb-1 text-lg font-semibold text-text-primary">Deployment Hooks</h2>
          <p className="mb-4 text-sm text-text-secondary">
            Hit Deploy to trigger a Vercel build, or copy the hook URL for CI/scripts.
          </p>
          <div className="space-y-3">
            {hooks.map((d, i) => (
              <div key={i} className="rounded-lg border border-border bg-primary p-4">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-text-primary">
                    {d.label ?? d.env}
                  </span>
                  <span className="rounded border border-border px-2 py-0.5 text-[10px] text-text-secondary">
                    deploy hook
                  </span>
                </div>
                {d.warning && (
                  <p className="mb-2 text-xs text-text-secondary">{d.warning}</p>
                )}
                <DeployHookActions url={d.url} label={d.label ?? d.env} />
              </div>
            ))}
          </div>
        </section>
      )}

      {repo.links && repo.links.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold text-text-primary">Links</h2>
          <div className="space-y-2">
            {repo.links.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-border p-3 text-sm text-text-primary hover:bg-keep-card-hover"
              >
                {link.label}
                <ExternalLink className="h-4 w-4 shrink-0 text-text-secondary" />
              </a>
            ))}
          </div>
        </section>
      )}

      {repo.envSheetUrl && (
        <section>
          <h2 className="mb-3 text-lg font-semibold text-text-primary">Env sheet</h2>
          <EnvSheetLink url={repo.envSheetUrl} />
        </section>
      )}
    </>
  );
}

export function RepoDetailView({ repo, backHref = "/" }: RepoDetailViewProps) {
  const { bg } = getKeepColor(repo.category);
  const catLabel = categoryMeta[repo.category]?.label ?? repo.category;
  const isCareStackBlogs = repo.slug === "carestack-blogs";

  const siteLinks = repo.deployments.filter((d) => d.type === "site");
  const hooks = repo.deployments.filter((d) => d.type === "hook");

  return (
    <div className="min-h-screen">
      <div className="border-b border-border px-4 py-8" style={{ backgroundColor: bg }}>
        <div className={isCareStackBlogs ? "mx-auto max-w-[1600px]" : "mx-auto max-w-4xl"}>
          <Link
            href={backHref}
            className="text-sm text-[#9aa0a6] hover:text-[#e8eaed]"
          >
            ← Back
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9aa0a6]">
              {catLabel}
            </span>
            {repo.label && (
              <span className="rounded bg-white/[0.08] px-2 py-0.5 text-[10px] text-[#bdc1c6]">
                {repo.label}
              </span>
            )}
          </div>

          <h1 className="mt-2 font-heading text-3xl font-bold text-[#e8eaed] md:text-4xl">
            {repo.name}
          </h1>
          <p className="mt-2 text-[#bdc1c6]">{repo.tagline}</p>

          {siteLinks.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-3">
              {siteLinks.map((d, i) => (
                <a
                  key={i}
                  href={d.url.startsWith("http") ? d.url : `https://${d.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-sm text-[#e8eaed] hover:bg-white/10"
                >
                  {d.label ?? d.env}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}

          {repo.githubUrl && (
            <a
              href={repo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-sm text-[#bdc1c6] hover:text-[#e8eaed] hover:underline"
            >
              {repo.githubUrl.includes("bitbucket.org") ? "Bitbucket" : "GitHub"}
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      <div
        className={
          isCareStackBlogs
            ? "mx-auto max-w-[1600px] px-4 py-8"
            : "mx-auto max-w-4xl px-4 py-8"
        }
      >
        {isCareStackBlogs ? (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,36%)_minmax(0,64%)]">
            <div className="order-2 space-y-8 rounded-lg border border-border bg-surface p-6 md:p-8 lg:order-1">
              <RepoContentSections
                repo={repo}
                siteLinks={siteLinks}
                hooks={hooks}
                showGenericDiagram={false}
              />
            </div>
            <aside className="order-1 lg:sticky lg:top-16 lg:order-2 lg:h-[calc(100vh-4rem)] lg:w-full">
              <CareStackBlogsArchitecture />
            </aside>
          </div>
        ) : (
          <div className="space-y-8 rounded-lg border border-border bg-surface p-6 md:p-8">
            <RepoContentSections
              repo={repo}
              siteLinks={siteLinks}
              hooks={hooks}
              showGenericDiagram
            />
          </div>
        )}
      </div>
    </div>
  );
}
