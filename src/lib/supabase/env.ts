export interface SupabasePublicConfig {
  url: string;
  key: string;
}

/**
 * Returns the public Supabase URL and publishable/anon key if configured.
 */
export function getSupabasePublicConfig(): SupabasePublicConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )?.trim();

  if (!url || !key) {
    return null;
  }

  return { url, key };
}

/**
 * Checks whether the public Supabase environment variables are configured.
 */
export function isSupabaseConfigured(): boolean {
  return getSupabasePublicConfig() !== null;
}

/**
 * Returns the server-only Supabase secret or service role key if configured.
 */
export function getSupabaseServerSecretKey(): string | null {
  const secretKey = (
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
  )?.trim();

  return secretKey || null;
}
