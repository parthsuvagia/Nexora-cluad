-- =====================================================================
-- Nexora Infotech: initial schema
-- Leads, chatbot conversations, AI knowledge base (RAG with pgvector),
-- site settings, admin access control and storage for knowledge documents.
--
-- Run with the Supabase CLI (`supabase db push`) or paste into the
-- Supabase SQL editor. Safe to run on a fresh project.
-- =====================================================================

create extension if not exists vector with schema extensions;
create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------------
-- Admin access control
-- ---------------------------------------------------------------------
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

-- ---------------------------------------------------------------------
-- Shared updated_at trigger
-- ---------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- Leads
-- ---------------------------------------------------------------------
do $$ begin
  create type public.lead_status as enum ('new', 'contacted', 'interested', 'follow_up', 'converted', 'lost');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.lead_source as enum ('contact_form', 'service_form', 'chatbot');
exception when duplicate_object then null; end $$;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  company text,
  service text,
  budget text,
  message text,
  source public.lead_source not null default 'contact_form',
  status public.lead_status not null default 'new',
  qualified boolean not null default false,
  qualification jsonb not null default '{}'::jsonb,
  page text,
  follow_up_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);
create index if not exists leads_source_idx on public.leads (source);
create index if not exists leads_service_idx on public.leads (service);

drop trigger if exists leads_touch on public.leads;
create trigger leads_touch before update on public.leads
  for each row execute function public.touch_updated_at();

create table if not exists public.lead_notes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  note text not null,
  author_email text,
  created_at timestamptz not null default now()
);
create index if not exists lead_notes_lead_idx on public.lead_notes (lead_id, created_at desc);

-- ---------------------------------------------------------------------
-- Chatbot conversations
-- ---------------------------------------------------------------------
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads (id) on delete set null,
  visitor_name text not null,
  visitor_phone text not null,
  visitor_email text,
  visitor_token_hash text not null,
  services_discussed text[] not null default '{}',
  qualification jsonb not null default '{}'::jsonb,
  message_count integer not null default 0,
  user_agent text,
  page text,
  started_at timestamptz not null default now(),
  last_message_at timestamptz not null default now()
);
create index if not exists conversations_last_idx on public.conversations (last_message_at desc);
create index if not exists conversations_lead_idx on public.conversations (lead_id);

create table if not exists public.chat_messages (
  id bigint generated always as identity primary key,
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null,
  sources jsonb,
  created_at timestamptz not null default now()
);
create index if not exists chat_messages_conv_idx on public.chat_messages (conversation_id, created_at);

-- ---------------------------------------------------------------------
-- AI knowledge base
-- ---------------------------------------------------------------------
create table if not exists public.knowledge_documents (
  id uuid primary key default gen_random_uuid(),
  filename text not null,
  storage_path text not null,
  mime_type text,
  size_bytes integer,
  category text not null default 'Documents',
  status text not null default 'processing' check (status in ('processing', 'ready', 'failed')),
  error text,
  chunk_count integer not null default 0,
  enabled boolean not null default true,
  uploaded_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
drop trigger if exists knowledge_documents_touch on public.knowledge_documents;
create trigger knowledge_documents_touch before update on public.knowledge_documents
  for each row execute function public.touch_updated_at();

create table if not exists public.knowledge_entries (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'General',
  question text,
  answer text not null,
  enabled boolean not null default true,
  created_by text,
  updated_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  fts tsvector generated always as (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(question, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(answer, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(category, '')), 'C')
  ) stored
);
create index if not exists knowledge_entries_fts_idx on public.knowledge_entries using gin (fts);
create index if not exists knowledge_entries_category_idx on public.knowledge_entries (category);
drop trigger if exists knowledge_entries_touch on public.knowledge_entries;
create trigger knowledge_entries_touch before update on public.knowledge_entries
  for each row execute function public.touch_updated_at();

-- Retrieval units. Every knowledge entry has one chunk; documents have many.
-- Embedding size 1536 matches OpenAI text-embedding-3-small (see README to change).
create table if not exists public.knowledge_chunks (
  id uuid primary key default gen_random_uuid(),
  entry_id uuid references public.knowledge_entries (id) on delete cascade,
  document_id uuid references public.knowledge_documents (id) on delete cascade,
  chunk_index integer not null default 0,
  content text not null,
  embedding extensions.vector(1536),
  fts tsvector generated always as (to_tsvector('english', content)) stored,
  created_at timestamptz not null default now(),
  constraint knowledge_chunks_parent check (num_nonnulls(entry_id, document_id) = 1)
);
create index if not exists knowledge_chunks_entry_idx on public.knowledge_chunks (entry_id);
create index if not exists knowledge_chunks_doc_idx on public.knowledge_chunks (document_id);
create index if not exists knowledge_chunks_fts_idx on public.knowledge_chunks using gin (fts);
create index if not exists knowledge_chunks_embedding_idx on public.knowledge_chunks
  using hnsw (embedding extensions.vector_cosine_ops);

create table if not exists public.knowledge_history (
  id bigint generated always as identity primary key,
  entry_id uuid,
  document_id uuid,
  action text not null,
  title text,
  snapshot jsonb,
  actor_email text,
  created_at timestamptz not null default now()
);
create index if not exists knowledge_history_created_idx on public.knowledge_history (created_at desc);

-- Semantic search over enabled knowledge.
create or replace function public.match_knowledge(
  query_embedding extensions.vector(1536),
  match_count integer default 6,
  min_similarity double precision default 0.25
)
returns table (id uuid, entry_id uuid, document_id uuid, title text, category text, content text, similarity double precision)
language sql
stable
set search_path = public, extensions
as $$
  select c.id, c.entry_id, c.document_id,
         coalesce(e.title, d.filename) as title,
         coalesce(e.category, d.category) as category,
         c.content,
         1 - (c.embedding <=> query_embedding) as similarity
  from public.knowledge_chunks c
  left join public.knowledge_entries e on e.id = c.entry_id
  left join public.knowledge_documents d on d.id = c.document_id
  where c.embedding is not null
    and (e.enabled is true or (d.enabled is true and d.status = 'ready'))
    and 1 - (c.embedding <=> query_embedding) >= min_similarity
  order by c.embedding <=> query_embedding
  limit match_count;
$$;

-- Keyword search fallback (used when no embedding provider is configured,
-- and blended with semantic results otherwise).
create or replace function public.search_knowledge_text(query_text text, match_count integer default 6)
returns table (id uuid, entry_id uuid, document_id uuid, title text, category text, content text, rank real)
language sql
stable
set search_path = public
as $$
  select c.id, c.entry_id, c.document_id,
         coalesce(e.title, d.filename) as title,
         coalesce(e.category, d.category) as category,
         c.content,
         ts_rank(c.fts, websearch_to_tsquery('english', query_text)) as rank
  from public.knowledge_chunks c
  left join public.knowledge_entries e on e.id = c.entry_id
  left join public.knowledge_documents d on d.id = c.document_id
  where c.fts @@ websearch_to_tsquery('english', query_text)
    and (e.enabled is true or (d.enabled is true and d.status = 'ready'))
  order by rank desc
  limit match_count;
$$;

-- ---------------------------------------------------------------------
-- Site settings (single row, JSON document edited in /admin/settings)
-- ---------------------------------------------------------------------
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_by text,
  updated_at timestamptz not null default now()
);
insert into public.site_settings (id, data) values (1, '{}'::jsonb) on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- Dashboard metrics
-- ---------------------------------------------------------------------
create or replace function public.dashboard_stats()
returns json
language sql
stable
security invoker
set search_path = public
as $$
  select json_build_object(
    'total_leads', (select count(*) from public.leads),
    'website_leads', (select count(*) from public.leads where source in ('contact_form', 'service_form')),
    'chatbot_visitors', (select count(*) from public.conversations),
    'total_conversations', (select count(*) from public.conversations where message_count > 0),
    'new_inquiries', (select count(*) from public.leads where status = 'new'),
    'qualified_leads', (select count(*) from public.leads where qualified or status in ('interested', 'follow_up', 'converted')),
    'pending_followups', (select count(*) from public.leads where status = 'follow_up'),
    'converted', (select count(*) from public.leads where status = 'converted')
  );
$$;

-- ---------------------------------------------------------------------
-- Row Level Security
-- Public visitors never talk to these tables directly: the website's
-- server routes validate input and write with the service-role key.
-- Signed-in admins (rows in admin_users) get full access.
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

revoke execute on function public.dashboard_stats() from anon;
revoke execute on function public.match_knowledge(extensions.vector, integer, double precision) from anon;
revoke execute on function public.search_knowledge_text(text, integer) from anon;

-- ---------------------------------------------------------------------
-- Storage bucket for uploaded knowledge documents (private)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'knowledge-docs', 'knowledge-docs', false, 10485760,
  array['application/pdf', 'text/plain', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
on conflict (id) do nothing;

drop policy if exists "admins manage knowledge docs" on storage.objects;
create policy "admins manage knowledge docs" on storage.objects
  for all to authenticated
  using (bucket_id = 'knowledge-docs' and public.is_admin())
  with check (bucket_id = 'knowledge-docs' and public.is_admin());
