import { NextResponse } from "next/server";
import {
  isVercelDeployHookUrl,
  type DeployHookError,
  type DeployHookResponse,
} from "~/lib/deploy-hook";

export async function POST(request: Request) {
  let body: { url?: string };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json<DeployHookError>(
      { ok: false, error: "Invalid request body" },
      { status: 400 }
    );
  }

  const { url } = body;

  if (!url || typeof url !== "string" || !isVercelDeployHookUrl(url)) {
    return NextResponse.json<DeployHookError>(
      { ok: false, error: "Invalid Vercel deploy hook URL" },
      { status: 400 }
    );
  }

  try {
    const res = await fetch(url, { method: "POST" });
    const data = (await res.json().catch(() => ({}))) as {
      job?: { id?: string; state?: string; createdAt?: number };
      error?: { message?: string };
    };

    if (!res.ok) {
      return NextResponse.json<DeployHookError>(
        {
          ok: false,
          error: data.error?.message ?? `Deploy failed (${res.status})`,
        },
        { status: res.status }
      );
    }

    const state = data.job?.state;
    const message = state
      ? `Deploy triggered — ${state}`
      : "Deploy triggered successfully";

    return NextResponse.json<DeployHookResponse>({
      ok: true,
      message,
      job: data.job,
    });
  } catch {
    return NextResponse.json<DeployHookError>(
      { ok: false, error: "Failed to reach Vercel" },
      { status: 502 }
    );
  }
}
