# Knowledge indexing: roles, grants and recovery

## What failed and why

`Saved, but indexing failed: permission denied for table knowledge_chunks` and
`Could not process the document: permission denied for table knowledge_chunks` are Postgres
privilege errors (SQLSTATE `42501`). They happen **before** Row Level Security is checked.

- The admin server actions used `createSupabaseServerClient()`: the anon key plus the admin's
  session cookie. PostgREST therefore ran every statement as the Postgres role **`authenticated`**.
- Supabase stopped granting table privileges to `anon`, `authenticated` and `service_role`
  automatically for new `public` tables (opt-out default for new projects from 30 May 2026,
  all projects from 30 Oct 2026). `20261203000000_init.sql` relied on those automatic grants.
- `knowledge_entries` and `knowledge_documents` had been granted, `knowledge_chunks` had not,
  so the entry/document row saved and the chunk insert was rejected in the same request.

Reproduced locally with Postgres 16 + PostgREST 13 and the original code: the entry insert
succeeded, the chunk insert returned `42501 permission denied for table knowledge_chunks`.

## The fix

1. `supabase/migrations/20261212000000_data_api_grants_and_reindex.sql` (idempotent, no data changes):
   - `select, insert, update, delete` to `service_role` and `authenticated` on the app tables,
     `revoke all` from `anon`. RLS stays on; `authenticated` rows are limited to admins by the
     existing `is_admin()` policies.
   - `replace_knowledge_chunks(p_entry_id, p_document_id, p_chunks)`: deletes and inserts one
     item's chunks in a single transaction and marks a document `ready` only after the insert
     succeeded. Executable by `service_role` only.
2. Server actions (`src/app/admin/knowledge-actions.ts`) call `requireAdmin()` first, then use
   `getAdminWriteClient()` (service role, server only). It refuses to run if
   `SUPABASE_SERVICE_ROLE_KEY` is actually an anon/publishable key.
3. Recovery: **Reindex** on each failed entry/document, **Retry failed indexing** for all of them.
   Documents are re-read from Storage (no re-upload). Uploading the same file (same name and size)
   again re-processes the existing record instead of creating a duplicate.

## Check the database (Supabase SQL editor)

```sql
-- Privileges per role (expect authenticated + service_role, no anon)
select table_name, grantee, string_agg(privilege_type, ', ' order by privilege_type) as privileges
from information_schema.role_table_grants
where table_schema = 'public' and grantee in ('anon', 'authenticated', 'service_role')
  and table_name like 'knowledge%'
group by 1, 2 order by 1, 2;

-- RLS on and policies present
select relname, relrowsecurity from pg_class
where relnamespace = 'public'::regnamespace and relname like 'knowledge%' and relkind = 'r';
select tablename, policyname, roles, cmd from pg_policies where schemaname = 'public' and tablename like 'knowledge%';

-- Items still needing indexing
select 'entry' as kind, e.title from public.knowledge_entries e
where not exists (select 1 from public.knowledge_chunks c where c.entry_id = e.id)
union all
select 'document', d.filename from public.knowledge_documents d where d.status <> 'ready' or d.chunk_count = 0;
```
