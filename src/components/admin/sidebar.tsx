"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpenText, LayoutDashboard, LogOut, Menu, MessagesSquare, Settings, Users, X, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/site/logo";
import { signOut } from "@/app/admin/actions-auth";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/leads", label: "Leads", icon: Users },
  { href: "/admin/chats", label: "Chat History", icon: MessagesSquare },
  { href: "/admin/knowledge", label: "AI Knowledge Base", icon: BookOpenText },
  { href: "/admin/settings", label: "Website Settings", icon: Settings },
];

export function AdminSidebar({ email }: { email: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const nav = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-5">
        <Link href="/admin" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu">
          <X className="size-5" />
        </button>
      </div>
      <nav className="mt-4 flex-1 space-y-1 px-3" aria-label="Admin">
        {items.map(({ href, label, icon: I }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
              active(href) ? "bg-gradient-to-r from-sky-light to-white text-accent shadow-soft ring-1 ring-sky-100" : "text-slate-600 hover:bg-slate-50 hover:text-ink",
            )}
          >
            <I className={cn("size-[18px]", active(href) ? "text-secondary" : "text-slate-400")} aria-hidden />
            {label}
          </Link>
        ))}
        <a href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50">
          <ExternalLink className="size-[18px] text-slate-400" aria-hidden /> View website
        </a>
      </nav>
      <div className="border-t border-line p-4">
        <p className="truncate text-xs text-muted" title={email}>
          Signed in as <span className="font-medium text-ink">{email}</span>
        </p>
        <form action={signOut}>
          <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-line py-2 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600">
            <LogOut className="size-4" aria-hidden /> Sign out
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-white/90 px-4 backdrop-blur lg:hidden">
        <Logo />
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="grid size-10 place-items-center rounded-lg border border-line">
          <Menu className="size-5" />
        </button>
      </div>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-line bg-white lg:block">{nav}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/30" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-white shadow-xl">{nav}</aside>
        </div>
      )}
    </>
  );
}
