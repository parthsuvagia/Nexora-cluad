import { createHash, randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/env";
import { getSiteSettings } from "@/lib/settings";
import { getServiceClient } from "@/lib/supabase/admin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { chatRegisterSchema } from "@/lib/validation";

/** Registers a chatbot visitor (name + phone required) and opens a conversation. */
export async function POST(req: Request) {
  const rl = rateLimit(`chatreg:${clientIp(req)}`, 6, 30 * 60 * 1000);
  if (!rl.ok) return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });

  const parsed = chatRegisterSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const fieldErrors = Object.fromEntries(Object.entries(z.flattenError(parsed.error).fieldErrors).map(([k, v]) => [k, v?.[0] ?? "Invalid value"]));
    return NextResponse.json({ error: "Please check your details.", fieldErrors }, { status: 400 });
  }
  if (parsed.data.website) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "The assistant is being set up. Please contact us on WhatsApp or by phone for now." }, { status: 503 });
  }

  const { fullName, phone, email } = parsed.data;
  const db = getServiceClient();
  const settings = await getSiteSettings();

  const { data: lead, error: leadErr } = await db
    .from("leads")
    .insert({ full_name: fullName, phone, email: email ?? null, source: "chatbot", page: req.headers.get("referer")?.slice(0, 200) ?? null })
    .select("id")
    .single();
  if (leadErr) {
    console.error("[chat] lead insert failed", leadErr);
    return NextResponse.json({ error: "Could not start the chat. Please try again." }, { status: 500 });
  }

  const token = randomBytes(32).toString("base64url");
  const { data: conv, error: convErr } = await db
    .from("conversations")
    .insert({
      lead_id: lead.id,
      visitor_name: fullName,
      visitor_phone: phone,
      visitor_email: email ?? null,
      visitor_token_hash: createHash("sha256").update(token).digest("hex"),
      user_agent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
    })
    .select("id")
    .single();
  if (convErr) {
    console.error("[chat] conversation insert failed", convErr);
    return NextResponse.json({ error: "Could not start the chat. Please try again." }, { status: 500 });
  }

  const firstName = fullName.split(" ")[0];
  const greeting = `Thanks, ${firstName}! How can I help you today? You can ask about our services, share your project idea, or ask about timelines and the next steps.`;
  await db.from("chat_messages").insert([
    { conversation_id: conv.id, role: "assistant", content: settings.chatbotWelcome },
    { conversation_id: conv.id, role: "assistant", content: greeting },
  ]);

  return NextResponse.json({ conversationId: conv.id, token, greeting });
}
