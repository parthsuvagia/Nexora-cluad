import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/env";
import { getServiceClient } from "@/lib/supabase/admin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { leadSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const rl = rateLimit(`lead:${clientIp(req)}`, 5, 10 * 60 * 1000);
  if (!rl.ok) {
    return NextResponse.json({ error: "Too many submissions. Please try again in a few minutes." }, { status: 429, headers: { "Retry-After": String(rl.retryAfter) } });
  }

  const body = await req.json().catch(() => null);
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = Object.fromEntries(Object.entries(z.flattenError(parsed.error).fieldErrors).map(([k, v]) => [k, v?.[0] ?? "Invalid value"]));
    return NextResponse.json({ error: "Please check the highlighted fields.", fieldErrors }, { status: 400 });
  }
  const d = parsed.data;
  // Honeypot filled → pretend success so bots learn nothing.
  if (d.website) return NextResponse.json({ ok: true });

  if (!isSupabaseConfigured()) {
    console.error("[leads] Supabase is not configured; inquiry could not be saved.");
    return NextResponse.json(
      { error: "Our inquiry system is being set up. Please contact us by phone or WhatsApp in the meantime." },
      { status: 503 },
    );
  }

  const { error } = await getServiceClient()
    .from("leads")
    .insert({
      full_name: d.fullName,
      phone: d.phone,
      email: d.email ?? null,
      company: d.company || null,
      service: d.service || null,
      budget: d.budget || null,
      message: d.message || null,
      source: d.source,
      page: d.page ?? null,
      qualified: Boolean(d.service && d.budget && d.message),
    });

  if (error) {
    console.error("[leads] insert failed", error);
    return NextResponse.json({ error: "We couldn't save your inquiry. Please try again or contact us directly." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
