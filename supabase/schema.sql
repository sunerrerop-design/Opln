-- Run this in your Supabase SQL editor
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  place_id text unique not null,
  name text not null,
  address text,
  phone text,
  rating numeric,
  review_count integer,
  maps_uri text,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'interested', 'closed', 'rejected')),
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists leads_status_idx on leads (status);
create index if not exists leads_created_at_idx on leads (created_at desc);

-- For MVP we allow anon access. Tighten with auth later.
alter table leads enable row level security;
create policy "anon_all" on leads for all to anon using (true) with check (true);
