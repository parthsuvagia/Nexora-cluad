"use client";

import { Bot, Loader2, RotateCcw, Send, User } from "lucide-react";
import { useState, useTransition } from "react";
import { testAssistant } from "@/app/admin/knowledge-actions";
import { btn } from "@/components/admin/ui";
import { cn } from "@/lib/utils";

type Turn = { role: "user" | "assistant"; content: string; sources?: { title: string; category: string; via: string; score: number }[]; mode?: string; error?: boolean };

export function TestConsole() {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [pending, start] = useTransition();

  function ask(text: string) {
    const q = text.trim();
    if (!q || pending) return;
    setInput("");
    const history = turns.filter((t) => !t.error).map(({ role, content }) => ({ role, content }));
    setTurns((t) => [...t, { role: "user", content: q }]);
    start(async () => {
      const res = await testAssistant(q, history);
      setTurns((t) => [
        ...t,
        "error" in res && res.error
          ? { role: "assistant", content: `Error: ${res.error}`, error: true }
          : { role: "assistant", content: (res as { reply: string }).reply, sources: (res as { sources: Turn["sources"] }).sources, mode: (res as { mode: string }).mode },
      ]);
    });
  }

  return (
    <div className="flex h-[640px] flex-col">
      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {!turns.length && (
          <div className="py-10 text-center text-sm text-muted">
            <Bot className="mx-auto mb-3 size-10 text-sky-300" />
            Ask a question the way a visitor would. You&apos;ll see the exact answer and which approved knowledge it used.
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {["What services do you offer?", "How much does a website cost?", "Do you build CRMs with WhatsApp?", "How long does a project take?"].map((s) => (
                <button key={s} onClick={() => ask(s)} className="rounded-full border border-sky-200 bg-white px-3 py-1.5 text-xs font-medium text-accent hover:bg-sky-light">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {turns.map((t, i) => (
          <div key={i} className={cn("flex gap-3", t.role === "user" && "flex-row-reverse")}>
            <span className={cn("grid size-8 shrink-0 place-items-center rounded-full", t.role === "user" ? "bg-ink text-white" : "bg-sky-light text-accent")}>
              {t.role === "user" ? <User className="size-4" /> : <Bot className="size-4" />}
            </span>
            <div className="max-w-[80%]">
              <div className={cn("whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm", t.role === "user" ? "bg-gradient-to-br from-secondary to-accent text-white" : t.error ? "bg-red-50 text-red-700" : "bg-surface text-slate-700 ring-1 ring-line")}>{t.content}</div>
              {t.role === "assistant" && !t.error && (
                <div className="mt-2 rounded-xl border border-dashed border-line p-3 text-xs text-muted">
                  <p className="font-semibold text-slate-600">
                    Mode: {t.mode === "ai" ? "AI (RAG)" : "Knowledge-only (no AI key)"} · Sources used: {t.sources?.length || 0}
                  </p>
                  {t.sources?.length ? (
                    <ul className="mt-1.5 space-y-0.5">
                      {t.sources.map((s, j) => (
                        <li key={j}>
                          [{j + 1}] {s.title} <span className="text-slate-400">({s.category}, {s.via}, {s.score})</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1">No matching knowledge. The assistant should hand off to your team.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {pending && (
          <p className="flex items-center gap-2 text-sm text-muted">
            <Loader2 className="size-4 animate-spin" /> Thinking...
          </p>
        )}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex gap-2 border-t border-line p-4"
      >
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask the chatbot a question..." className="input" aria-label="Test question" />
        <button disabled={pending || !input.trim()} className={btn.primary}>
          <Send className="size-4" /> Ask
        </button>
        <button type="button" onClick={() => setTurns([])} className={btn.secondary} aria-label="Reset conversation">
          <RotateCcw className="size-4" />
        </button>
      </form>
    </div>
  );
}
