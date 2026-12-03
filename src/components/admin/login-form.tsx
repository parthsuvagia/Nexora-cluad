"use client";

import { Loader2, Lock, Mail } from "lucide-react";
import { useActionState } from "react";
import { signIn } from "@/app/admin/actions-auth";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, undefined);
  return (
    <form action={action} className="space-y-4">
      <div>
        <label htmlFor="email" className="label">Email</label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
          <input id="email" name="email" type="email" required autoComplete="username" defaultValue={state?.email} key={state?.email ?? "email"} className="input pl-10" placeholder="admin@nexorainfotech.com" />
        </div>
      </div>
      <div>
        <label htmlFor="password" className="label">Password</label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
          <input id="password" name="password" type="password" required autoComplete="current-password" className="input pl-10" placeholder="••••••••" />
        </div>
      </div>
      {state?.error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-primary font-semibold text-white shadow-glow transition hover:brightness-105 disabled:opacity-60">
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden />} Sign in
      </button>
    </form>
  );
}
