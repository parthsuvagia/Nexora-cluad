import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { runAssistant, type Qualification } from "@/lib/ai/assistant";
import { isSupabaseConfigured } from "@/lib/env";
import { getSiteSettings } from "@/lib/settings";
import { getServiceClient } from "@/lib/supabase/admin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { chatMessageSchema } from "@/lib/validation";

export const maxDuration = 60;

function tokenMatches(token: string, hash: string) {
  const a = Buffer.from(createHash("sha256").update(token).digest("hex"));
  const b = Buffer.from(hash);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  const parsed = chatMessageSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid message." }, { status: 400 });
  const { conversationId, token, message } = parsed.data;

  const ipLimit = rateLimit(`chatmsg-ip:${clientIp(req)}`, 40, 10 * 60 * 1000);
  const convLimit = rateLimit(`chatmsg:${conversationId}`, 25, 10 * 60 * 1000);
  if (!ipLimit.ok || !convLimit.ok) {
    return NextResponse.json({ error: "You're sending messages quickly. Please wait a moment and try again." }, { status: 429 });
  }
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "The assistant is not configured yet." }, { status: 503 });

  const db = getServiceClient();
  const { data: conv } = await db
    .from("conversations")
    .select("id, lead_id, visitor_token_hash, services_discussed, qualification, message_count")
    .eq("id", conversationId)
    .maybeSingle();
  if (!conv || !tokenMatches(token, conv.visitor_token_hash)) {
    return NextResponse.json({ error: "Your chat session has expired. Please start a new chat." }, { status: 401 });
  }

  const { data: rows } = await db
    .from("chat_messages")
    .select("role, content")
    .eq("conversation_id", conversationId)
    .in("role", ["user", "assistant"])
    .order("created_at", { ascending: false })
    .limit(12);
  const history = (rows ?? []).reverse() as { role: "user" | "assistant"; content: string }[];

  await db.from("chat_messages").insert({ conversation_id: conversationId, role: "user", content: message });

  const settings = await getSiteSettings();
  let result;
  try {
    result = await runAssistant(db, settings, history, message);
  } catch (err) {
    console.error("[chat] assistant failed", err);
    result = {
      reply: `I'm having trouble answering right now. Our team will follow up with you shortly. You can also reach us on WhatsApp at ${settings.phone}.`,
      qualification: { needs_human: true } as Qualification,
      sources: [],
      mode: "ai" as const,
    };
  }

  await db.from("chat_messages").insert({ conversation_id: conversationId, role: "assistant", content: result.reply, sources: result.sources });

  // Merge lead-qualification details gathered so far.
  const q = result.qualification;
  const prevQ = (conv.qualification ?? {}) as Qualification;
  const mergedQ: Qualification = {
    ...prevQ,
    ...Object.fromEntries(Object.entries(q).filter(([, v]) => v !== null && v !== undefined && v !== "" && v !== false)),
  };
  const services = Array.from(new Set([...(conv.services_discussed ?? []), ...(q.service ? [q.service] : [])]));

  await db
    .from("conversations")
    .update({ qualification: mergedQ, services_discussed: services, message_count: (conv.message_count ?? 0) + 2, last_message_at: new Date().toISOString() })
    .eq("id", conversationId);

  if (conv.lead_id) {
    const update: Record<string, unknown> = { qualification: mergedQ };
    if (mergedQ.service) update.service = mergedQ.service;
    if (mergedQ.budget) update.budget = mergedQ.budget;
    if (mergedQ.requirements) update.message = mergedQ.requirements;
    if (mergedQ.service && (mergedQ.budget || mergedQ.requirements)) update.qualified = true;
    await db.from("leads").update(update).eq("id", conv.lead_id);
  }

  return NextResponse.json({ reply: result.reply, suggestWhatsApp: Boolean(q.needs_human || q.wants_consultation) });
}
