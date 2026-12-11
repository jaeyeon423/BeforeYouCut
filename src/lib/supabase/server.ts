import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabasePublicConfig, getSupabaseServerSecretKey } from "./env";

const SERVER_AUTH_OPTIONS = {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
} as const;

/**
 * Lazily creates a server-side Supabase client with the public key.
 */
export function createServerSupabaseClient(): SupabaseClient {
  const config = getSupabasePublicConfig();

  if (!config) {
    throw new Error(
      "Supabase public environment variables (NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY) are not configured.",
    );
  }

  return createClient(config.url, config.key, SERVER_AUTH_OPTIONS);
}

/**
 * Lazily creates a privileged server-side Supabase client with the secret/service role key.
 */
export function createAdminSupabaseClient(): SupabaseClient {
  const config = getSupabasePublicConfig();
  const secretKey = getSupabaseServerSecretKey();

  if (!config || !secretKey) {
    throw new Error(
      "Supabase admin environment variables (NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY) are not configured.",
    );
  }

  return createClient(config.url, secretKey, SERVER_AUTH_OPTIONS);
}
