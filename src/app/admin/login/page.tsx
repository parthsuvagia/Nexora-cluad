import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { LogoMark } from "@/components/site/logo";
import { isSupabaseConfigured } from "@/lib/env";
import { getAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin login" };

export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin");
  const configured = isSupabaseConfigured();
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-5">
      <div aria-hidden className="grid-bg noise-mask absolute inset-0" />
      <div aria-hidden className="absolute -top-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-sky-200/60 blur-3xl" />
      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <LogoMark className="mx-auto size-14" />
          <h1 className="mt-5 text-2xl font-bold">Nexora Admin</h1>
          <p className="mt-1 text-sm text-muted">Sign in to manage leads, chats and the AI knowledge base.</p>
        </div>
        <div className="card p-7">
          {!configured && (
            <p className="mb-5 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
              Supabase is not configured yet. Set the environment variables listed in the README, then create an admin user.
            </p>
          )}
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
