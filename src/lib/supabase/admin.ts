import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env, isSupabaseConfigured, serviceKeyRole } from "@/lib/env";

let cached: SupabaseClient | null = null;

/**
 * Service-role client. Bypasses RLS, so it must only be used in server code
 * after validating input (public forms, chatbot) or after verifying the admin.
 */
export function getServiceClient(): SupabaseClient {
  if (!isSupabaseConfigured()) {
    throw new SupabaseNotConfiguredError();
  }
  if (!cached) {
    cached = createClient(env.supabaseUrl, env.supabaseServiceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return cached;
}

/**
 * Service-role client for admin writes. Call only after requireAdmin() succeeded.
 * Throws a clear error if SUPABASE_SERVICE_ROLE_KEY is actually the anon/publishable key,
 * because then every "privileged" write would silently run as the anon role.
 */
export function getAdminWriteClient(): SupabaseClient {
  const role = serviceKeyRole();
  if (role === "anon" || role === "authenticated") {
    throw new Error(
      `SUPABASE_SERVICE_ROLE_KEY on the server is ${role === "anon" ? "an anon/publishable" : "a user"} key, not the service_role/secret key. Copy the secret key from Supabase → Project Settings → API Keys into Vercel → Settings → Environment Variables and redeploy.`,
    );
  }
  return getServiceClient();
}

export class SupabaseNotConfiguredError extends Error {
  constructor() {
    super("Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY.");
    this.name = "SupabaseNotConfiguredError";
  }
}
