-- Editable storefront content (homepage slides/copy, about us, blog articles, FAQs)
-- Public read for storefront hydration; admin writes via service-role Edge Function.

create table if not exists public.site_content (
  key text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

drop policy if exists "Public read site_content" on public.site_content;
create policy "Public read site_content"
  on public.site_content
  for select
  using (true);
