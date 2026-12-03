import "server-only";
import { unstable_cache } from "next/cache";
import { defaultSettings, type SiteSettings } from "@/content/site";
import { isSupabaseConfigured } from "@/lib/env";
import { getServiceClient } from "@/lib/supabase/admin";

export const SETTINGS_TAG = "site-settings";

function merge(stored: Partial<SiteSettings> | null | undefined): SiteSettings {
  if (!stored) return defaultSettings;
  const out = { ...defaultSettings } as SiteSettings;
  for (const [key, value] of Object.entries(stored) as [keyof SiteSettings, unknown][]) {
    if (value === null || value === undefined || value === "") continue;
    if (Array.isArray(value) && value.length === 0 && key !== "testimonials") continue;
    (out as Record<string, unknown>)[key] =
      typeof value === "object" && !Array.isArray(value)
        ? { ...(defaultSettings[key] as object), ...(value as object) }
        : value;
  }
  return out;
}

const loadSettings = unstable_cache(
  async (): Promise<Partial<SiteSettings> | null> => {
    if (!isSupabaseConfigured()) return null;
    try {
      const { data, error } = await getServiceClient().from("site_settings").select("data").eq("id", 1).maybeSingle();
      if (error) throw error;
      return (data?.data as Partial<SiteSettings>) ?? null;
    } catch (err) {
      console.error("[settings] failed to load site settings, using defaults", err);
      return null;
    }
  },
  ["site-settings"],
  { tags: [SETTINGS_TAG], revalidate: 300 },
);

/** Site settings with admin overrides from the database merged over defaults. */
export async function getSiteSettings(): Promise<SiteSettings> {
  return merge(await loadSettings());
}

/** Uncached read for the admin editor. */
export async function getStoredSettings(): Promise<SiteSettings> {
  if (!isSupabaseConfigured()) return defaultSettings;
  const { data } = await getServiceClient().from("site_settings").select("data").eq("id", 1).maybeSingle();
  return merge(data?.data as Partial<SiteSettings>);
}
