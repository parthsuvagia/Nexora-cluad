"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/admin/knowledge", label: "Knowledge entries" },
  { href: "/admin/knowledge/documents", label: "Documents" },
  { href: "/admin/knowledge/test", label: "Test chatbot" },
  { href: "/admin/knowledge/history", label: "Update history" },
];

export function KnowledgeTabs() {
  const p = usePathname();
  const isActive = (h: string) => (h === "/admin/knowledge" ? p === h || p === "/admin/knowledge/new" || /^\/admin\/knowledge\/[0-9a-f-]{36}$/.test(p) : p.startsWith(h));
  return (
    <nav className="mb-6 flex gap-1 overflow-x-auto rounded-2xl border border-line bg-white p-1.5 shadow-soft" aria-label="Knowledge base sections">
      {tabs.map((t) => (
        <Link key={t.href} href={t.href} className={cn("whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition", isActive(t.href) ? "bg-gradient-to-r from-accent to-secondary text-white shadow-soft" : "text-slate-600 hover:bg-surface")}>
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
