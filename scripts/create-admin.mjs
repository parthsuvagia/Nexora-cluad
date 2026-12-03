#!/usr/bin/env node
/**
 * Create (or promote) an admin user for /admin.
 *
 *   node --env-file=.env.local scripts/create-admin.mjs admin@example.com "StrongPassword123!"
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. If the user
 * already exists, it is simply added to public.admin_users (password unchanged).
 */
import { createClient } from "@supabase/supabase-js";

const [email, password] = process.argv.slice(2);
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!email) {
  console.error('Usage: node --env-file=.env.local scripts/create-admin.mjs <email> "<password>"');
  process.exit(1);
}
if (!url || !key) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY first.");
  process.exit(1);
}

const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

async function findUser(target) {
  for (let page = 1; page < 50; page++) {
    const { data, error } = await db.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const u = data.users.find((x) => x.email?.toLowerCase() === target.toLowerCase());
    if (u) return u;
    if (data.users.length < 200) return null;
  }
  return null;
}

let user = await findUser(email);
if (!user) {
  if (!password || password.length < 10) {
    console.error("New admin needs a password of at least 10 characters.");
    process.exit(1);
  }
  const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
  user = data.user;
  console.log(`Created auth user ${email}`);
}

const { error } = await db.from("admin_users").upsert({ user_id: user.id, email: user.email });
if (error) throw error;
console.log(`✔ ${email} is now an admin. Sign in at /admin/login`);
