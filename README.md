# LeadFlow

**Real-time lead intelligence pipeline** — Automates the journey from form capture to sales-ready lead.

```
Form Submit → Auto-Enrich → Score → Route → Alert → Live Dashboard
     │              │         │       │        │           │
   50ms          2-3s       <1s     <1s      <1s      Real-time
```

---

## The Problem

Sales teams waste 60%+ of their time researching unqualified leads. Marketing captures leads, but sales has no context — company size, tech stack, role seniority, intent signals. High-value leads go cold while reps chase noise.

---

## The Solution

LeadFlow sits between marketing capture and the CRM. It automatically enriches every lead, scores it 0–100, and surfaces only qualified prospects in a real-time dashboard with instant Slack/email alerts.

---

## Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐     ┌────────────────┐
│  Landing    │────▶│  /api/leads  │────▶│  Supabase   │────▶│  n8n Webhook   │
│  Page       │     │  (Next.js)   │     │  (Postgres) │     │  (Workflow)    │
└─────────────┘     └──────────────┘     └──────┬──────┘     └───────┬────────┘
                                                  │                 │
                                                  ▼                 ▼
┌─────────────┐     ┌──────────────┐     ┌─────────────┐     ┌────────────────┐
│  Dashboard  │◀───│  Realtime    │◀───│  Updated    │◀───│  Enrich + Score │
│  (Next.js)  │     │  Subscription│     │  Row        │     │  & Notify       │
└─────────────┘     └──────────────┘     └─────────────┘     └────────────────┘
```

---

## Stack

| Layer | Technology | Why |
|-------|------------|-----|
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript | Server Components, streaming, modern React |
| **Styling** | Tailwind CSS v4, Radix UI, Custom Design System | OKLCH tokens, glassmorphism, 3D buttons, elevation system |
| **Database** | Supabase (PostgreSQL) | Auth + DB + Realtime + RLS in one |
| **Auth** | Supabase Auth (Magic Links) | Zero-friction for sales users |
| **Automation** | n8n Cloud | Visual workflows, 300+ integrations, version-controlled |
| **Deployment** | Vercel | Git-native, edge functions, preview deployments |
| **Validation** | Zod + React Hook Form | Type-safe end-to-end |

---

## Key Features

### Public Landing Page
- Animated background, feature highlights, tech stack
- Lead capture form with instant validation (Zod)
- Optimistic UI with loading/error/success states

### Authentication
- Magic link email login (no passwords)
- Protected dashboard routes via middleware
- Session management with SSR

### Real-Time Dashboard
- Live stats cards (Total, New, Qualified, Avg Score)
- Searchable, sortable, paginated leads table
- **Instant updates via Supabase Realtime** — no refresh needed
- Score visualization, status badges, company avatars
- Full enrichment data modal

### n8n Enrichment Workflow
- Webhook receiver with secret validation
- Enrichment via external APIs (Clearbit, Apollo — pluggable)
- Configurable scoring algorithm (fit + intent + engagement)
- Conditional notifications: Slack + Email for qualified leads (≥70)
- Idempotent Supabase updates with `return=representation`

---

## Project Structure

```
leadflow-v2/
├── n8n/
│   └── lead-enrichment-workflow.json    # n8n workflow (import to n8n Cloud)
├── supabase/
│   └── schema.sql                       # DB schema, RLS, realtime, helpers
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── leads/route.ts           # POST/GET leads + n8n trigger
│   │   │   └── n8n/enrichment/route.ts  # n8n callback receiver
│   │   ├── dashboard/
│   │   │   ├── page.tsx                 # Server component (auth check)
│   │   │   └── dashboard-client.tsx     # Client component (realtime)
│   │   ├── login/page.tsx               # Magic link login
│   │   ├── page.tsx                     # Landing page
│   │   ├── layout.tsx                   # Root layout + providers
│   │   └── globals.css                  # Design system (OKLCH, glass, elevation)
│   ├── components/
│   │   ├── ui/                          # Button, Input, Card, Badge, Select, Table, Skeleton
│   │   ├── lead-capture-form.tsx        # Public form with RHF + Zod
│   │   ├── leads-table.tsx              # Realtime table with search/sort/pagination
│   │   ├── stats-cards.tsx              # Dashboard metrics
│   │   └── auth-provider.tsx            # Supabase auth context
│   ├── lib/
│   │   ├── supabase/client.ts           # Browser Supabase client
│   │   ├── supabase/server.ts           # Server Supabase client
│   │   ├── types.ts                     # TypeScript interfaces
│   │   ├── validations.ts               # Zod schemas
│   │   └── utils.ts                     # Helpers (cn, formatting, colors)
│   └── middleware.ts                    # Auth protection
├── .env.example                         # Environment template
├── .gitignore
└── package.json
```

---

## Getting Started

### Prerequisites
- Node.js 20+
- Supabase account
- n8n Cloud account (or self-hosted)
- Vercel account (for deployment)

### Local Development

```bash
# Clone
git clone https://github.com/Dev200607/leadflow-v2.git
cd leadflow-v2

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# Edit .env.local with your keys (see below)

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | ✅ |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key (client) | ✅ |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role (server) | ✅ |
| `N8N_WEBHOOK_URL` | n8n production webhook URL | ✅ |
| `N8N_WEBHOOK_SECRET` | Shared secret for webhook auth | ✅ |
| `NEXT_PUBLIC_APP_URL` | Your app URL (e.g., `http://localhost:3000`) | ✅ |

---

## Supabase Setup

1. Create project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in SQL Editor
3. Enable Realtime: Database → Replication → `leads` table → **ON**
4. Get API keys: Settings → API → `anon` + `service_role`

### Schema Highlights
- `leads` table with enrichment JSONB, score (0–100), status enum
- RLS: `anon` can INSERT, authenticated can SELECT/UPDATE
- Helper function `update_updated_at_column()` for auto-timestamps

---

## n8n Setup

1. Create account at [n8n.cloud](https://n8n.cloud)
2. Import `n8n/lead-enrichment-workflow.json`
3. Create credentials:
   - **Supabase**: Host + Service Role Key
   - **Slack Webhook** (optional): Incoming webhook URL
   - **HTTP Request** for email (Resend/SendGrid/Mailgun)
4. Add Environment Variables (Settings → Environment Variables):
   ```
   N8N_WEBHOOK_SECRET=your_random_string
   SUPABASE_SERVICE_ROLE_KEY=sb_secret_...
   NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
   SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...
   EMAIL_WEBHOOK_URL=https://api.resend.com/emails
   SALES_EMAIL=sales@yourcompany.com
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```
5. Assign credentials to nodes → **Activate** workflow
6. Copy **Production Webhook URL** → Add to Vercel `N8N_WEBHOOK_URL`

---

## Deployment (Vercel)

1. Push to GitHub
2. Import repo in Vercel
3. Add all environment variables (see table above)
4. Deploy
5. Update `NEXT_PUBLIC_APP_URL` in Vercel + n8n to production URL
6. Redeploy

---

## Design System

Custom design system in `src/app/globals.css`:

- **Colors**: OKLCH color space (perceptually uniform), dark premium palette
- **Glassmorphism**: 3 strengths (`glass`, `glassStrong`, `glassSubtle`) with backdrop blur
- **Elevation**: 4 levels (`elev1`–`elev4`) with layered shadows
- **3D Buttons**: Physics-based press/lift, 6 variants, 5 sizes, loading state
- **Animations**: Stagger, shimmer, pulse, slide-in with `prefers-reduced-motion` support
- **Tokens**: CSS custom properties for all spacing, radius, transitions

---

## Extending

| Feature | Effort | Approach |
|---------|--------|----------|
| **Multi-tenant** | Medium | Add `org_id` to leads + RLS policies + n8n workspace separation |
| **CRM Sync** | Low | n8n: HubSpot/Salesforce/Pipedrive node after qualified check |
| **Lead Nurture** | Low | n8n: If score 40–69 → add to email sequence → re-score on click |
| **AI Scoring** | Medium | Replace rule-based score with fine-tuned model on conversions |
| **Analytics** | Low | PostHog/Mixpanel on dashboard events |

---

## Scripts

```bash
npm run dev          # Development server (Turbopack)
npm run build        # Production build
npm run start        # Production server
npm run lint         # ESLint
npm run typecheck    # TypeScript check
```

---

## License

MIT — Free to use, modify, distribute.

---

## Author

Built by [Dev200607](https://github.com/Dev200607) — Full-stack developer focused on automation, internal tools, and clean architecture.

---

## Live Demo

- **Vercel**: [leadflow-v2.vercel.app](https://leadflow-v2.vercel.app) *(deploy your own)*
- **GitHub**: [github.com/Dev200607/leadflow-v2](https://github.com/Dev200607/leadflow-v2)