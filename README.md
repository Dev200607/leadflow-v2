# LeadFlow v2: Automated Lead Capture and Scoring

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?logo=supabase&logoColor=white)
![n8n](https://img.shields.io/badge/n8n-EA4B71?logo=n8n&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow)

**Live demo:** https://leadflow-v2-ten.vercel.app


LeadFlow captures website leads, scores them automatically and alerts the team on Slack about the qualified ones.

## Features

- Public lead capture form with input validation and duplicate email checks
- Automatic rule-based lead scoring (0-100) with the reasons saved for each lead
- Slack alerts for qualified leads
- Dashboard with stats, search and status filter
- Passwordless magic link login

## Architecture

![Architecture](architecture.svg)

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

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public key used by the browser |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key, never expose it |
| `N8N_WEBHOOK_URL` | Production webhook URL from n8n |
| `N8N_WEBHOOK_SECRET` | Shared secret, same value as n8n Header Auth |

## Security

- The n8n webhook requires a secret header.
- Listing leads through `/api/leads` requires a logged-in user.
- New sign-ups are disabled in Supabase, so only invited users reach the dashboard.

## Limitations and next steps

- Scoring is rule-based and trusts what the visitor types.
- Planned: company data from an enrichment API, LLM-assisted scoring, email alerts and spam protection on the form.

## License

Released under the [MIT License](LICENSE).

## Author

Keshav Dev Singh
