# Nexora Infotech – Corporate Website, AI Assistant & Admin Dashboard

A premium, light-theme corporate website for **Nexora Infotech** (Surat, Gujarat), with a lead-qualifying **AI chatbot** grounded in admin-approved knowledge (RAG) and a secure **admin dashboard** for leads, conversations, knowledge training and website settings.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide · Supabase (Postgres, Auth, Storage, pgvector) · configurable AI provider · Vercel.

---

## 1. What's included

### Public website
| Route | Contents |
| --- | --- |
| `/` | Animated hero with floating UI mockups, animated counters (4+, 32+, 192+), services, why Nexora, process, featured projects, tech marquee, testimonials, FAQ, inquiry form, CTA |
| `/about` | Overview, story, mission/vision, core values, timeline, team, technology expertise |
| `/services` + `/services/[slug]` | All five services with illustrations, features, benefits, tech stack, CTAs and service inquiry forms |
| `/portfolio` | Filterable showcase (Websites, E-commerce, Web Applications, CRM, Custom Software) |
| `/founders` | Founder profiles (Parth Suvagia, Vimla Shiroya), philosophy, journey, founders' message |
| `/contact` | Contact form, click-to-call, email, WhatsApp, Google Maps embed, business hours |
| `/faq` | Categorised FAQs with FAQPage schema |

Plus: sticky glass navigation, branded loading animation, page transitions, scroll/stagger animations, 3D tilt cards, floating WhatsApp button, `prefers-reduced-motion` support, unique metadata per page, Open Graph image, `sitemap.xml`, `robots.txt`, Organization + LocalBusiness JSON-LD.

### Nexora AI Assistant
- Floating chat (bottom right), welcome message, typing indicator, suggestion chips, mobile full-height panel.
- **Name + contact number are required** before chatting (email optional). Visitor, lead and every message are stored.
- Answers only from **enabled knowledge** (hybrid retrieval: pgvector semantic search + Postgres full-text search).
- Extracts lead qualification (service, budget, requirements, timeline, consultation intent) into the lead record.
- Offers a WhatsApp hand-off when it can't answer or the visitor wants a consultation.
- **Knowledge-only mode**: with no AI key configured, it returns the closest approved answer or hands off to the team. It never makes things up.

### Admin dashboard (`/admin`)
- Supabase Auth email/password login; access limited to users listed in `admin_users`. All routes protected by `proxy.ts` + server-side checks + Row Level Security.
- **Overview:** website leads, chatbot visitors, conversations, new inquiries, qualified leads, pending follow-ups, pipeline, AI status.
- **Leads:** search, filter by service/status/source, pagination, detail view, status updates, qualified flag, follow-up date, internal notes, full chat history, **CSV export**.
- **Chat History:** every conversation with visitor details, questions asked, services discussed and qualification.
- **AI Knowledge Base:** add/edit/delete/enable/disable entries (title, category, question, answer), search, **upload PDF/TXT/DOCX** (stored in Supabase Storage, chunked and embedded), import starter knowledge generated from the website, re-index, **test & preview chatbot answers with sources**, update history.
- **Website Settings:** contact info, company description, service summaries, FAQs, testimonials, social links, WhatsApp number, business hours, chatbot welcome message. Changes go live immediately.

---

## 2. Local setup

Requirements: Node.js 20.9+ (22 recommended), a Supabase project (or the Supabase CLI with Docker for a local stack).

```bash
npm install
cp .env.example .env.local   # then fill in values (see below)
```

### 2.1 Database
**Option A: hosted Supabase (recommended)**
1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run every file in `supabase/migrations/` **in filename order**:
   `20261203000000_init.sql`, then `20261212000000_data_api_grants_and_reindex.sql`.
   (Or with the CLI: `npx supabase link --project-ref <ref>` then `npx supabase db push`.)
   The second file adds the explicit table grants that Supabase now requires (new tables are no longer
   exposed to the Data API automatically) and the atomic `replace_knowledge_chunks()` indexing function.
   Without it, knowledge indexing fails with `permission denied for table knowledge_chunks`.
3. Copy **Project URL**, **anon/publishable key** and **service_role/secret key** from *Project Settings → API* into `.env.local`.

**Option B: local Supabase**
```bash
npx supabase start          # needs Docker; applies migrations automatically
npx supabase status         # shows the local URL and keys
```

The migration creates all tables, the `vector` extension, retrieval functions, RLS policies and the private `knowledge-docs` storage bucket.

### 2.2 Create your admin account
```bash
node --env-file=.env.local scripts/create-admin.mjs you@nexorainfotech.com "a-strong-password"
```
Run it again with another email to add more admins. To remove access, delete the row from `admin_users`.

### 2.3 Run
```bash
npm run dev        # http://localhost:3000
```
Then sign in at `/admin/login`, open **AI Knowledge Base → Import starter knowledge**, and add your pricing, policies and other approved information.

---

## 3. AI configuration

All AI calls happen in server routes; keys are never sent to the browser.

| Variable | Purpose |
| --- | --- |
| `AI_PROVIDER` | `openai` (default), `anthropic`, `gemini` or `openai-compatible` |
| `AI_API_KEY` | Key for the chat provider |
| `AI_MODEL` | Optional override (defaults: `gpt-5-mini`, `claude-haiku-5-5`, `gemini-2.5-flash`) |
| `AI_BASE_URL` | For OpenAI-compatible APIs (Groq, OpenRouter, Together, Azure OpenAI, self-hosted gateways) |
| `EMBEDDING_PROVIDER` | `openai`, `gemini`, `openai-compatible` or `none`. Defaults to the chat provider (`none` for Anthropic, which has no embeddings API) |
| `EMBEDDING_API_KEY` / `EMBEDDING_MODEL` / `EMBEDDING_BASE_URL` | Embedding settings; key defaults to `AI_API_KEY` |

**Examples**
- *OpenAI for everything:* `AI_PROVIDER=openai`, `AI_API_KEY=sk-...`
- *Claude for chat, OpenAI for embeddings:* `AI_PROVIDER=anthropic`, `AI_API_KEY=<anthropic key>`, `EMBEDDING_PROVIDER=openai`, `EMBEDDING_API_KEY=sk-...`
- *Gemini for everything:* `AI_PROVIDER=gemini`, `AI_API_KEY=<google ai key>`

Embeddings must be **1536-dimensional** (OpenAI `text-embedding-3-small` and Gemini `gemini-embedding-001` are requested at 1536). To use a different size, change `vector(1536)` in the migration and `EMBEDDING_DIMENSIONS` in `src/lib/ai/config.ts`.

Without embeddings, retrieval falls back to Postgres full-text search. After adding or changing an embedding key, click **Re-index** in the knowledge base.

**Model id note:** check your provider's current model list and set `AI_MODEL` if a default has been retired.

---

## 4. Deploying to Vercel

1. Push this repository to GitHub and click **Add New → Project** in Vercel, then import it (framework preset: Next.js; no extra build settings).
2. Add every variable from `.env.example` under **Settings → Environment Variables** (Production and Preview). Set `NEXT_PUBLIC_SITE_URL` to your real domain.
3. Deploy, then add your custom domain under **Settings → Domains**.
4. In Supabase → **Authentication → URL Configuration**, set the Site URL to your domain.
5. Create your admin with `scripts/create-admin.mjs` (run locally against the production env values).

Notes
- Uploads are limited to **4 MB** per document to stay under Vercel's request body limit.
- The chat route allows up to 60 seconds (`maxDuration`), which fits Vercel's default limits.
- Rate limiting is in-memory per serverless instance. For strict global limits, plug in Upstash Redis in `src/lib/rate-limit.ts`.

---

## 5. Before launch: replace the placeholders

The site deliberately contains **no invented client names, testimonials, results or founder biographies**. Replace these:

| Item | Where |
| --- | --- |
| Founder introductions, philosophy, photos, founders' message | `src/content/about.ts` (add photos to `public/founders/` and set `photo`) |
| Testimonials (currently placeholders) | Admin → Website Settings → Testimonials |
| Business hours (default Mon–Sat 10 AM–7 PM is an assumption) | Admin → Website Settings |
| Social media links (hidden until added) | Admin → Website Settings |
| Portfolio (currently labelled "Concept" sample visuals) | `src/content/portfolio.ts`; set `sample: false`, add `url` |
| Timeline period labels | `src/content/about.ts` |
| Technology list | `src/content/site.ts` (`techStack`) and each service's `stack` in `src/content/services.ts` |
| Budget ranges in forms | `src/content/site.ts` (`budgetOptions`) |
| Pricing, policies and other chatbot knowledge | Admin → AI Knowledge Base |

---

## 6. Project structure

```
src/
  app/
    (site)/            public pages (shared layout: nav, footer, chatbot, WhatsApp)
    admin/             login, protected panel (overview, leads, chats, knowledge, settings), server actions
    api/               leads, chat/register, chat/message, admin/leads/export
    sitemap.ts robots.ts opengraph-image.tsx
  components/
    site/ ui/ chat/ admin/
  content/             editable copy: site, services, portfolio, about, starter knowledge
  lib/
    ai/                provider adapters, RAG retrieval, document extraction, assistant
    supabase/          browser, server (cookie) and service-role clients
    auth.ts settings.ts validation.ts rate-limit.ts
  proxy.ts             session refresh + /admin protection
supabase/migrations/   database schema, RLS, functions, storage bucket
scripts/create-admin.mjs
```

## 7. Security summary
- Knowledge indexing: the server action verifies the admin (session + `admin_users`), then writes with the service-role client through `replace_knowledge_chunks()`, which swaps an item's chunks in one transaction. Failed items show **Reindex**, and **Retry failed indexing** re-processes them from Storage without duplicates. See `docs/knowledge-indexing.md`.
- Service-role key used only in server code; the browser never talks to the database directly (RLS blocks anonymous access to every table).
- Admin access = valid Supabase session **and** a row in `admin_users`, checked in the proxy, on every page and in every server action; RLS enforces the same rule in Postgres.
- Chat sessions are authorised with a random per-conversation token (only its SHA-256 hash is stored).
- Input validated with Zod; honeypot fields and rate limits on public forms, chat and login; CSV export neutralises spreadsheet formulas; security headers set in `next.config.ts`.

## 8. Scripts
| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` | ESLint |
| `node --env-file=.env.local scripts/create-admin.mjs <email> "<password>"` | Create or promote an admin |
