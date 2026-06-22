import { ExternalLink } from "lucide-react";
import type { PiperRepo } from "~/lib/repos";
import { DeployHookActions } from "~/components/piper/DeployHookActions";

export function DeploymentTable({ deployments }: { deployments: PiperRepo["deployments"] }) {
  return (
    <div className="space-y-3">
      {deployments.map((d, i) => (
        <div key={i} className="rounded-lg border border-border p-3">
          <p className="mb-1 text-sm font-medium text-text-primary">
            {d.label ?? d.env}
            {d.type === "hook" && (
              <span className="ml-2 text-xs text-text-secondary">(deploy hook)</span>
            )}
          </p>
          {d.type === "hook" ? (
            <DeployHookActions url={d.url} label={d.label ?? d.env} />
          ) : (
            <a
              href={d.url.startsWith("http") ? d.url : `https://${d.url}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-text-primary underline decoration-white/20 hover:decoration-white/50"
            >
              {d.url}
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      ))}
    </div>
  );
}

export function EnvSheetLink({ url }: { url: string }) {
  if (!url) return <p className="text-sm text-text-secondary">No env sheet linked yet.</p>;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm text-text-primary underline decoration-white/20 hover:decoration-white/50"
    >
      View env sheet
      <ExternalLink className="h-3.5 w-3.5" />
    </a>
  );
}
