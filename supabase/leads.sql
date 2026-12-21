create table if not exists public.leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  type text not null check (type in ('project_enquiry', 'product_interest')),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 254),
  company text check (company is null or char_length(company) <= 120),
  interest text check (interest is null or char_length(interest) <= 120),
  budget text check (budget is null or char_length(budget) <= 80),
  timeline text check (timeline is null or char_length(timeline) <= 80),
  message text not null check (char_length(message) between 10 and 2000),
  source text check (source is null or char_length(source) <= 160)
);

alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
