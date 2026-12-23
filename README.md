# LeadFlow v2: Automated Lead Capture and Scoring

**Live demo:** https://leadflow-v2-ten.vercel.app

LeadFlow captures website leads, scores them automatically and alerts the team on Slack about the qualified ones.

## How it works

1. A visitor submits the public form, and Next.js saves the lead in Supabase.
2. The app calls an n8n webhook (protected by a secret header) with the lead ID.
3. n8n fetches the lead, scores it and saves the result.
4. Leads scoring 70 or more are marked `qualified` and trigger a Slack alert.
5. The team views leads on a dashboard behind magic link login.

## Scoring rules

| Signal | Points |
|---|---|
| Decision maker (CEO, CTO, Founder, Director etc.) | 40 |
| Manager, Lead or Senior role | 30 |
| Any other role (interns and students get 0) | 15 |
| Work email | 30 |
| Company given | 20 |
| Phone given | 10 |

## Setup

1. Run `npm install`.
2. In the Supabase SQL Editor, run `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local` and fill in the Supabase URL and keys, `N8N_WEBHOOK_URL` and `N8N_WEBHOOK_SECRET`.
4. In n8n, import `n8n/leadflow-scoring-workflow.json`, replace the Supabase project URL with yours, add Header Auth (`x-webhook-secret`) and Supabase credentials, paste your Slack webhook URL, turn the Slack node on and publish.
5. In Supabase, add `<your-site>/auth/callback` to the redirect URLs, create your user and turn off new sign-ups.
6. Run `npm run dev`.

## Stack

Next.js, Supabase (Postgres and Auth), n8n, Slack, Vercel.
