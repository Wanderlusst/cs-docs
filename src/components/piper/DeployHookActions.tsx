"use client";

import { useState } from "react";
import { Check, Copy, Loader2, Rocket } from "lucide-react";
import { cn } from "~/lib/utils";

type DeployStatus = "idle" | "loading" | "success" | "error";

interface DeployHookActionsProps {
  url: string;
  label?: string;
}

export function DeployHookActions({ url, label }: DeployHookActionsProps) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<DeployStatus>("idle");
  const [message, setMessage] = useState("");

  const copy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const deploy = async () => {
    const name = label ?? "this environment";
    if (!window.confirm(`Trigger deploy for "${name}"?`)) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/deploy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        job?: { id?: string; state?: string };
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error ?? "Deploy failed");
        return;
      }

      setStatus("success");
      setMessage(data.message ?? "Deploy triggered");
      setTimeout(() => {
        setStatus("idle");
        setMessage("");
      }, 6000);
    } catch {
      setStatus("error");
      setMessage("Network error — try again");
    }
  };

  return (
    <div className="space-y-3">
      <p className="break-all font-mono text-xs text-text-secondary">{url}</p>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={deploy}
          disabled={status === "loading"}
          className={cn(
            "inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-colors",
            status === "loading"
              ? "cursor-not-allowed border-border bg-surface text-text-secondary"
              : "border-white/20 bg-[#e8eaed] text-[#202124] hover:bg-white"
          )}
        >
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Rocket className="h-4 w-4" />
          )}
          {status === "loading" ? "Deploying…" : "Deploy"}
        </button>

        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm text-text-secondary hover:bg-keep-card-hover hover:text-text-primary"
        >
          {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy URL"}
        </button>
      </div>

      {message && (
        <p
          className={cn(
            "text-sm",
            status === "success" && "text-success",
            status === "error" && "text-warning"
          )}
        >
          {status === "success" && "✓ "}
          {status === "error" && "✗ "}
          {message}
        </p>
      )}
    </div>
  );
}
