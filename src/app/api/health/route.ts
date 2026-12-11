import { NextResponse } from "next/server";
import { getSupabasePublicConfig } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";

type SupabaseHealthStatus = "unconfigured" | "reachable" | "unreachable";

/**
 * Reports service health and Supabase REST endpoint reachability without failing on missing config.
 */
export async function GET(): Promise<NextResponse> {
  const config = getSupabasePublicConfig();
  let status: SupabaseHealthStatus = "unconfigured";

  if (config) {
    try {
      const response = await fetch(`${config.url.replace(/\/+$/, "")}/rest/v1/`, {
        method: "HEAD",
        headers: {
          apikey: config.key,
        },
        signal: AbortSignal.timeout(3000),
      });

      status = response.status < 500 ? "reachable" : "unreachable";
    } catch {
      status = "unreachable";
    }
  }

  return NextResponse.json({
    ok: true,
    timestamp: new Date().toISOString(),
    supabase: {
      configured: config !== null,
      status,
    },
  });
}
