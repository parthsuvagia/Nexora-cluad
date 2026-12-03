"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Loader2, MessageCircle, RotateCcw, Send, ShieldCheck, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string; whatsapp?: boolean };
type Session = { conversationId: string; token: string; name: string; messages: Msg[] };

const STORAGE_KEY = "nexora-chat-v1";
const suggestions = ["What services do you offer?", "I need a website for my business", "How does your process work?", "Can I book a free consultation?"];

/** Very small, safe formatter: paragraphs, bullet lists and **bold** (no HTML injection). */
function Rich({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  const inline = (s: string) =>
    s.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <span key={i}>{part}</span>,
    );
  return (
    <>
      {blocks.map((b, i) => {
        const lines = b.split("\n");
        if (lines.every((l) => /^\s*([-*•]|\d+\.)\s+/.test(l))) {
          return (
            <ul key={i} className="my-1 list-disc space-y-0.5 pl-4">
              {lines.map((l, j) => (
                <li key={j}>{inline(l.replace(/^\s*([-*•]|\d+\.)\s+/, ""))}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className={i ? "mt-2" : ""}>
            {lines.map((l, j) => (
              <span key={j}>
                {inline(l)}
                {j < lines.length - 1 && <br />}
              </span>
            ))}
          </p>
        );
      })}
    </>
  );
}

export function ChatWidget({ welcome, whatsappNumber }: { welcome: string; whatsappNumber: string }) {
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [registering, setRegistering] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [showNudge, setShowNudge] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring persisted chat after hydration
      if (raw) setSession(JSON.parse(raw));
    } catch {}
    const t = setTimeout(() => setShowNudge(true), 6000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (session) localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...session, messages: session.messages.slice(-60) }));
  }, [session]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [session?.messages.length, typing, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function register(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!data.fullName || data.fullName.trim().length < 2) errs.fullName = "Please enter your full name";
    if (!data.phone || !/^[+()\-\s\d]{7,20}$/.test(data.phone.trim())) errs.phone = "Please enter a valid contact number";
    setFieldErrors(errs);
    if (Object.keys(errs).length) return;

    setRegistering(true);
    setError(null);
    try {
      const res = await fetch("/api/chat/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        throw new Error(json.error || "Could not start the chat.");
      }
      setSession({
        conversationId: json.conversationId,
        token: json.token,
        name: data.fullName.trim(),
        messages: [
          { role: "assistant", content: welcome },
          { role: "assistant", content: json.greeting },
        ],
      });
      setTimeout(() => inputRef.current?.focus(), 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start the chat.");
    } finally {
      setRegistering(false);
    }
  }

  async function send(text: string) {
    const message = text.trim();
    if (!message || !session || typing) return;
    setInput("");
    setError(null);
    const next = { ...session, messages: [...session.messages, { role: "user" as const, content: message }] };
    setSession(next);
    setTyping(true);
    try {
      const res = await fetch("/api/chat/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversationId: session.conversationId, token: session.token, message }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 401) {
        localStorage.removeItem(STORAGE_KEY);
        setSession(null);
        throw new Error(json.error);
      }
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setSession((s) => (s ? { ...s, messages: [...s.messages, { role: "assistant", content: json.reply, whatsapp: json.suggestWhatsApp }] } : s));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setTyping(false);
    }
  }

  function reset() {
    localStorage.removeItem(STORAGE_KEY);
    setSession(null);
    setError(null);
  }

  const userCount = session?.messages.filter((m) => m.role === "user").length ?? 0;

  return (
    <>
      {/* Launcher */}
      <div className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7">
        <AnimatePresence>
          {showNudge && !open && (
            <motion.button
              type="button"
              onClick={() => {
                setOpen(true);
                setShowNudge(false);
              }}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass absolute bottom-20 right-0 hidden w-60 rounded-2xl rounded-br-md p-3.5 text-left text-sm text-ink shadow-lift sm:block"
            >
              <span className="font-semibold">Hi there! 👋</span> Have a project in mind? I can help you plan it.
            </motion.button>
          )}
        </AnimatePresence>
        <motion.button
          type="button"
          onClick={() => {
            setOpen((o) => !o);
            setShowNudge(false);
          }}
          aria-label={open ? "Close Nexora AI Assistant" : "Open Nexora AI Assistant"}
          aria-expanded={open}
          className="relative grid size-14 place-items-center rounded-full bg-gradient-to-br sm:size-16 from-primary via-secondary to-accent text-white shadow-glow"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
        >
          {!open && <span className="absolute inset-0 animate-pulse-ring rounded-full bg-primary" aria-hidden />}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={open ? "x" : "chat"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }} className="relative">
              {open ? <X className="size-7" /> : <MessageCircle className="size-7" />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Nexora AI Assistant"
            className="fixed inset-x-3 bottom-24 top-20 z-50 flex flex-col overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-[0_30px_80px_-20px_rgba(2,132,199,0.45)] sm:inset-x-auto sm:bottom-28 sm:right-7 sm:top-auto sm:h-[min(640px,calc(100dvh-9rem))] sm:w-[400px]"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
          >
            {/* Header */}
            <div className="relative overflow-hidden bg-gradient-to-br from-accent via-secondary to-primary px-5 py-4 text-white">
              <div className="grid-bg absolute inset-0 opacity-20" aria-hidden />
              <div className="relative flex items-center gap-3">
                <span className="relative grid size-11 place-items-center rounded-2xl bg-white/20 backdrop-blur">
                  <Bot className="size-6" aria-hidden />
                  <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-emerald-400 ring-2 ring-sky-500" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display font-bold leading-tight">Nexora AI Assistant</p>
                  <p className="text-xs text-sky-100">Online · Typically replies instantly</p>
                </div>
                {session && (
                  <button type="button" onClick={reset} className="grid size-9 place-items-center rounded-full hover:bg-white/15" aria-label="Start a new chat" title="Start a new chat">
                    <RotateCcw className="size-4" />
                  </button>
                )}
                <button type="button" onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-full hover:bg-white/15" aria-label="Close chat">
                  <X className="size-5" />
                </button>
              </div>
            </div>

            {!session ? (
              /* Pre-chat registration */
              <div className="flex-1 overflow-y-auto bg-surface p-5">
                <div className="flex gap-2.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sky-light text-accent">
                    <Bot className="size-4" aria-hidden />
                  </span>
                  <div className="rounded-2xl rounded-tl-md bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 shadow-soft">{welcome}</div>
                </div>
                <form onSubmit={register} className="mt-5 rounded-2xl border border-line bg-white p-4 shadow-soft" noValidate>
                  <p className="text-sm font-semibold text-ink">Before we start, please share your details</p>
                  <p className="mt-1 text-xs text-muted">So our team can follow up on your requirements.</p>
                  <div className="mt-4 space-y-3">
                    <div>
                      <label htmlFor="chat-name" className="mb-1 block text-xs font-medium text-ink">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input id="chat-name" name="fullName" autoComplete="name" className="input py-2.5" placeholder="Your full name" aria-invalid={!!fieldErrors.fullName} />
                      {fieldErrors.fullName && <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>}
                    </div>
                    <div>
                      <label htmlFor="chat-phone" className="mb-1 block text-xs font-medium text-ink">
                        Contact Number <span className="text-red-500">*</span>
                      </label>
                      <input id="chat-phone" name="phone" type="tel" autoComplete="tel" className="input py-2.5" placeholder="+91 98765 43210" aria-invalid={!!fieldErrors.phone} />
                      {fieldErrors.phone && <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="chat-email" className="mb-1 block text-xs font-medium text-ink">
                        Email Address <span className="text-muted">(optional)</span>
                      </label>
                      <input id="chat-email" name="email" type="email" autoComplete="email" className="input py-2.5" placeholder="you@company.com" />
                      {fieldErrors.email && <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>}
                    </div>
                    <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                  </div>
                  {error && (
                    <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700" role="alert">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={registering}
                    className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-primary text-sm font-semibold text-white shadow-glow transition hover:brightness-105 disabled:opacity-60"
                  >
                    {registering ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <MessageCircle className="size-4" aria-hidden />}
                    Start conversation
                  </button>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted">
                    <ShieldCheck className="size-3.5" aria-hidden /> Your details are kept private and secure.
                  </p>
                </form>
              </div>
            ) : (
              <>
                <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-surface p-4" aria-live="polite">
                  {session.messages.map((m, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={cn("flex gap-2", m.role === "user" && "justify-end")}>
                      {m.role === "assistant" && (
                        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sky-light text-accent">
                          <Bot className="size-3.5" aria-hidden />
                        </span>
                      )}
                      <div className="max-w-[82%]">
                        <div
                          className={cn(
                            "px-3.5 py-2.5 text-sm leading-relaxed",
                            m.role === "user" ? "rounded-2xl rounded-br-md bg-gradient-to-br from-secondary to-accent text-white" : "rounded-2xl rounded-tl-md bg-white text-slate-700 shadow-soft",
                          )}
                        >
                          <Rich text={m.content} />
                        </div>
                        {m.whatsapp && (
                          <a
                            href={whatsappLink(whatsappNumber, `Hi Nexora Infotech, I'm ${session.name}. I was chatting with your AI assistant about my project.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-2 text-xs font-semibold text-white shadow-soft transition hover:brightness-105"
                          >
                            <WhatsAppIcon className="size-3.5" /> Continue on WhatsApp
                          </a>
                        )}
                      </div>
                    </motion.div>
                  ))}
                  {typing && (
                    <div className="flex gap-2" aria-label="Assistant is typing">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sky-light text-accent">
                        <Bot className="size-3.5" aria-hidden />
                      </span>
                      <div className="flex items-center gap-1 rounded-2xl rounded-tl-md bg-white px-4 py-3 shadow-soft">
                        {[0, 1, 2].map((d) => (
                          <motion.span key={d} className="size-2 rounded-full bg-sky-400" animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }} />
                        ))}
                      </div>
                    </div>
                  )}
                  {userCount === 0 && !typing && (
                    <div className="flex flex-wrap gap-2 pl-9">
                      {suggestions.map((s) => (
                        <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-sky-200 bg-white px-3 py-1.5 text-xs font-medium text-accent transition hover:bg-sky-light">
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                  {error && (
                    <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700" role="alert">
                      {error}
                    </p>
                  )}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(input);
                  }}
                  className="border-t border-line bg-white p-3"
                >
                  <div className="flex items-end gap-2 rounded-2xl border border-line bg-surface p-1.5 focus-within:border-secondary focus-within:ring-4 focus-within:ring-sky-100">
                    <label htmlFor="chat-input" className="sr-only">
                      Type your message
                    </label>
                    <textarea
                      id="chat-input"
                      ref={inputRef}
                      rows={1}
                      value={input}
                      maxLength={2000}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          send(input);
                        }
                      }}
                      placeholder="Type your message..."
                      className="max-h-28 min-h-10 flex-1 resize-none bg-transparent px-2.5 py-2 text-sm outline-none placeholder:text-slate-400"
                    />
                    <button
                      type="submit"
                      disabled={!input.trim() || typing}
                      aria-label="Send message"
                      className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-secondary to-accent text-white transition disabled:opacity-40"
                    >
                      <Send className="size-4" />
                    </button>
                  </div>
                  <p className="mt-2 text-center text-[10px] text-muted">AI answers use Nexora&apos;s approved information. Our team will follow up on anything else.</p>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
