import "server-only";

/** Central place to read server configuration. Never import this in client components. */
export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
  supabaseServiceKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  storageBucket: process.env.SUPABASE_KNOWLEDGE_BUCKET || "knowledge-docs",
};

export function isSupabaseConfigured() {
  return Boolean(env.supabaseUrl && env.supabaseAnonKey && env.supabaseServiceKey);
}

/**
 * Which Postgres role SUPABASE_SERVICE_ROLE_KEY will run as. Legacy keys are JWTs with a
 * `role` claim; new keys are `sb_secret_...` (service role) or `sb_publishable_...` (anon).
 * Used to give a clear error when the anon/publishable key was pasted by mistake.
 */
export function serviceKeyRole(): "service_role" | "anon" | "authenticated" | "unknown" | "missing" {
  const key = env.supabaseServiceKey.trim();
  if (!key) return "missing";
  if (key.startsWith("sb_secret_")) return "service_role";
  if (key.startsWith("sb_publishable_")) return "anon";
  const parts = key.split(".");
  if (parts.length === 3) {
    try {
      const role = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8")).role;
      if (role === "service_role" || role === "anon" || role === "authenticated") return role;
    } catch {
      /* fall through */
    }
  }
  return "unknown";
}
