import { Bot, User } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";

export type ChatMessage = { id: number; role: string; content: string; created_at: string };

export function Transcript({ messages }: { messages: ChatMessage[] }) {
  return (
    <ol className="space-y-4 p-5">
      {messages.map((m) => (
        <li key={m.id} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
          <span className={cn("grid size-8 shrink-0 place-items-center rounded-full", m.role === "user" ? "bg-ink text-white" : "bg-sky-light text-accent")}>
            {m.role === "user" ? <User className="size-4" aria-label="Visitor" /> : <Bot className="size-4" aria-label="Assistant" />}
          </span>
          <div className={cn("max-w-[80%]", m.role === "user" && "text-right")}>
            <div className={cn("inline-block whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-left text-sm leading-relaxed", m.role === "user" ? "rounded-tr-md bg-gradient-to-br from-secondary to-accent text-white" : "rounded-tl-md bg-surface text-slate-700 ring-1 ring-line")}>
              {m.content}
            </div>
            <p className="mt-1 text-[11px] text-muted">{formatDate(m.created_at, true)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
