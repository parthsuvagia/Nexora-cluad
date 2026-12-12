-- =====================================================================
-- Nexora Infotech: explicit Data API grants + atomic chunk replacement
--
-- Why: Supabase no longer grants table privileges to the API roles
-- (anon / authenticated / service_role) automatically for new tables in
-- `public` (opt-out default for new projects since 30 May 2026, all
-- projects from 30 Oct 2026). The initial migration relied on those
-- automatic grants, so Postgres rejected writes with
--   "permission denied for table knowledge_chunks"   (SQLSTATE 42501)
-- before Row Level Security was even evaluated.
--
-- This migration is safe to run more than once and on a live database:
--   * no table is dropped, truncated or altered; no data is touched
--   * RLS stays enabled on every table
--   * anon (public visitors) gets NO table access: the website's server
--     routes validate input and use the service role
--   * authenticated users get privileges, but RLS still limits every row
--     to admins listed in public.admin_users
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Table and sequence privileges
-- ---------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['admin_users','leads','lead_notes','conversations','chat_messages',
                           'knowledge_documents','knowledge_entries','knowledge_chunks',
                           'knowledge_history','site_settings']
  loop
    -- Server-side code (after validation / admin verification).
    execute format('grant select, insert, update, delete on table public.%I to service_role', t);
    -- Signed-in users; RLS policies below restrict rows to admins.
    execute format('grant select, insert, update, delete on table public.%I to authenticated', t);
    -- Public visitors never read or write these tables directly.
    execute format('revoke all on table public.%I from anon', t);
  end loop;
end $$;

grant usage on schema public to authenticated, service_role;
grant usage, select on all sequences in schema public to authenticated, service_role;

-- pgvector type/operators live in the extensions schema.
grant usage on schema extensions to authenticated, service_role;

-- ---------------------------------------------------------------------
-- 2. Row Level Security (re-asserted, idempotent)
-- ---------------------------------------------------------------------
alter table public.admin_users enable row level security;
alter table public.leads enable row level security;
alter table public.lead_notes enable row level security;
alter table public.conversations enable row level security;
alter table public.chat_messages enable row level security;
alter table public.knowledge_documents enable row level security;
alter table public.knowledge_entries enable row level security;
alter table public.knowledge_chunks enable row level security;
alter table public.knowledge_history enable row level security;
alter table public.site_settings enable row level security;

do $$
declare t text;
begin
  foreach t in array array['leads','lead_notes','conversations','chat_messages','knowledge_documents',
                           'knowledge_entries','knowledge_chunks','knowledge_history','site_settings']
  loop
    execute format('drop policy if exists "admins manage %1$s" on public.%1$I', t);
    execute format('create policy "admins manage %1$s" on public.%1$I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

drop policy if exists "admins read admin_users" on public.admin_users;
create policy "admins read admin_users" on public.admin_users
  for select to authenticated using (public.is_admin() or user_id = auth.uid());

-- admin_users is managed from the SQL editor only; signed-in users can read their own row.
revoke insert, update, delete on table public.admin_users from authenticated;

-- ---------------------------------------------------------------------
-- 3. Function privileges
-- ---------------------------------------------------------------------
grant execute on function public.is_admin() to authenticated, service_role;
grant execute on function public.dashboard_stats() to authenticated, service_role;
grant execute on function public.match_knowledge(extensions.vector, integer, double precision) to authenticated, service_role;
grant execute on function public.search_knowledge_text(text, integer) to authenticated, service_role;
revoke execute on function public.dashboard_stats() from anon;
revoke execute on function public.match_knowledge(extensions.vector, integer, double precision) from anon;
revoke execute on function public.search_knowledge_text(text, integer) from anon;

-- ---------------------------------------------------------------------
-- 4. Atomic, idempotent chunk replacement
--    Deletes the old chunks of ONE entry or ONE document and inserts the
--    new ones in a single transaction, so a failure never leaves a
--    half-indexed record. For documents it also marks the document
--    ready with the new chunk count, only after the insert succeeded.
--    Called only by the server (service role) after the admin check.
-- ---------------------------------------------------------------------
create or replace function public.replace_knowledge_chunks(
  p_entry_id uuid,
  p_document_id uuid,
  p_chunks jsonb
)
returns integer
language plpgsql
security invoker
set search_path = public, extensions
as $$
declare
  n integer;
begin
  if num_nonnulls(p_entry_id, p_document_id) <> 1 then
    raise exception 'replace_knowledge_chunks: pass exactly one of p_entry_id or p_document_id';
  end if;
  if p_chunks is null or jsonb_typeof(p_chunks) <> 'array' or jsonb_array_length(p_chunks) = 0 then
    raise exception 'replace_knowledge_chunks: p_chunks must be a non-empty JSON array';
  end if;
  if p_entry_id is not null and not exists (select 1 from public.knowledge_entries where id = p_entry_id) then
    raise exception 'Knowledge entry % does not exist', p_entry_id;
  end if;
  if p_document_id is not null and not exists (select 1 from public.knowledge_documents where id = p_document_id) then
    raise exception 'Knowledge document % does not exist', p_document_id;
  end if;

  if p_entry_id is not null then
    delete from public.knowledge_chunks where entry_id = p_entry_id;
  else
    delete from public.knowledge_chunks where document_id = p_document_id;
  end if;

  insert into public.knowledge_chunks (entry_id, document_id, chunk_index, content, embedding)
  select p_entry_id, p_document_id, c.chunk_index, c.content, c.embedding::extensions.vector
  from jsonb_to_recordset(p_chunks) as c(chunk_index integer, content text, embedding text)
  where coalesce(btrim(c.content), '') <> '';
  get diagnostics n = row_count;

  if n = 0 then
    raise exception 'replace_knowledge_chunks: no non-empty chunks to insert';
  end if;

  if p_document_id is not null then
    update public.knowledge_documents
       set status = 'ready', chunk_count = n, error = null
     where id = p_document_id;
  end if;

  return n;
end;
$$;

revoke all on function public.replace_knowledge_chunks(uuid, uuid, jsonb) from public, anon, authenticated;
grant execute on function public.replace_knowledge_chunks(uuid, uuid, jsonb) to service_role;

-- Ask PostgREST to pick up the new function right away.
notify pgrst, 'reload schema';
