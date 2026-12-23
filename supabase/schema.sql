-- LeadFlow v2 Database Schema
-- Run this in Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Leads table
create table if not exists leads (
  id uuid primary key default uuid_generate_v4(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,

  -- Form fields (from public capture form)
  email text not null unique,
  first_name text,
  last_name text,
  company text,
  role text,
  phone text,
  source text default 'website',

  -- Pipeline tracking
  status text not null default 'new' check (status in ('new', 'enriching', 'enriched', 'qualified', 'disqualified', 'contacted')),
  score int not null default 0,

  -- Enrichment data (flexible JSONB)
  enrichment_data jsonb,
  enriched_at timestamp with time zone
);

-- Indexes for common queries
create index if not exists idx_leads_email on leads(email);
create index if not exists idx_leads_status on leads(status);
create index if not exists idx_leads_score on leads(score desc);
create index if not exists idx_leads_created_at on leads(created_at desc);
create index if not exists idx_leads_company on leads(company);

-- Updated_at trigger
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

create trigger update_leads_updated_at
  before update on leads
  for each row
  execute function update_updated_at_column();

-- Row Level Security
alter table leads enable row level security;

-- Public can insert (lead capture form)
create policy "Public can insert leads"
  on leads for insert
  with check (true);

-- Authenticated users can read all leads
create policy "Authenticated users can read leads"
  on leads for select
  using (auth.role() = 'authenticated');

-- Authenticated users can update leads (dashboard actions)
create policy "Authenticated users can update leads"
  on leads for update
  using (auth.role() = 'authenticated');

-- Realtime publication for live dashboard updates
alter publication supabase_realtime add table leads;

-- Helper function for n8n webhook (service role only)
-- This allows n8n to update leads without needing RLS bypass
create or replace function enrich_lead(lead_id uuid, enrichment jsonb, score int)
returns void
language plpgsql
security definer
as $$
begin
  update leads
  set
    enrichment_data = enrichment,
    score = score,
    enriched_at = timezone('utc'::text, now()),
    status = case
      when score >= 70 then 'qualified'
      when score >= 40 then 'enriched'
      else 'enriched'
    end
  where id = lead_id;
end;
$$;
grant select, insert, update on public.leads to service_role;
grant select, update on public.leads to authenticated;
