"use client";

import { useState } from "react";
import { Check, Copy, Eye, EyeOff } from "lucide-react";
import type { CredentialGroup } from "~/lib/repos";

function CopyValue({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="shrink-0 rounded-md border border-border p-2 text-text-secondary hover:bg-keep-card-hover hover:text-text-primary"
      aria-label={`Copy ${label}`}
    >
      {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
    </button>
  );
}

function SecretValue({ value }: { value: string }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <span className="flex-1 font-mono text-sm text-text-primary">
        {visible ? value : "••••••••••"}
      </span>
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        className="rounded-md border border-border p-2 text-text-secondary hover:bg-keep-card-hover hover:text-text-primary"
        aria-label={visible ? "Hide password" : "Show password"}
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
      <CopyValue value={value} label="password" />
    </div>
  );
}

export function CredentialsSection({ credentials }: { credentials: CredentialGroup[] }) {
  if (!credentials.length) return null;

  return (
    <section>
      <h2 className="mb-1 text-lg font-semibold text-text-primary">Credentials</h2>
      <p className="mb-4 text-sm text-text-secondary">Internal team logins — copy only, do not share externally.</p>
      <div className="space-y-4">
        {credentials.map((group, i) => (
          <div key={i} className="rounded-lg border border-border bg-primary p-4">
            <p className="mb-1 text-sm font-medium text-text-primary">{group.service}</p>
            {group.note && (
              <p className="mb-3 text-xs text-text-secondary">{group.note}</p>
            )}
            <div className="space-y-3">
              {group.fields.map((field, j) => (
                <div key={j}>
                  <p className="mb-1 text-xs text-text-secondary">{field.label}</p>
                  {field.secret ? (
                    <SecretValue value={field.value} />
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="flex-1 break-all font-mono text-sm text-text-primary">
                        {field.value}
                      </span>
                      <CopyValue value={field.value} label={field.label} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
