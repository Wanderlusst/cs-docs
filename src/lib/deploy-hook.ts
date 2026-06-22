const VERCEL_HOOK_HOST = "api.vercel.com";
const VERCEL_HOOK_PREFIX = "/v1/integrations/deploy/";

export function isVercelDeployHookUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      parsed.hostname === VERCEL_HOOK_HOST &&
      parsed.pathname.startsWith(VERCEL_HOOK_PREFIX)
    );
  } catch {
    return false;
  }
}

export type DeployHookResponse = {
  ok: true;
  message: string;
  job?: {
    id?: string;
    state?: string;
    createdAt?: number;
  };
};

export type DeployHookError = {
  ok: false;
  error: string;
};
