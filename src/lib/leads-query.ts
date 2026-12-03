import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { leadStatuses, leadSources } from "@/lib/validation";

export type LeadFilters = { q?: string; service?: string; status?: string; source?: string };

export function readFilters(sp: Record<string, string | string[] | undefined>): LeadFilters {
  const get = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string).trim() : undefined) || undefined;
  return { q: get("q"), service: get("service"), status: get("status"), source: get("source") };
}

/** Apply search & filters to a leads query. User input is sanitised before use in the PostgREST `or` filter. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function applyLeadFilters<T extends { or: any; eq: any }>(query: T, f: LeadFilters): T {
  let q = query;
  if (f.q) {
    const term = f.q.replace(/[%,()*\\:"']/g, " ").trim().slice(0, 80);
    if (term) q = q.or(`full_name.ilike.%${term}%,phone.ilike.%${term}%,email.ilike.%${term}%,company.ilike.%${term}%`);
  }
  if (f.service) q = q.eq("service", f.service);
  if (f.status && (leadStatuses as readonly string[]).includes(f.status)) q = q.eq("status", f.status);
  if (f.source && (leadSources as readonly string[]).includes(f.source)) q = q.eq("source", f.source);
  return q;
}

export function leadsBase(db: SupabaseClient, columns = "*", count = false) {
  return db.from("leads").select(columns, count ? { count: "exact" } : undefined);
}
