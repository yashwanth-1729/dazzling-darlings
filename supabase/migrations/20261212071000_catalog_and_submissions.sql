begin;

create table if not exists public.products (
  slug text primary key,
  sku text not null unique,
  name text not null,
  category text not null,
  source_category text not null default '',
  description text not null default '',
  finish text,
  price integer not null check (price > 0),
  mrp integer not null check (mrp >= 0),
  in_stock boolean not null default true,
  image text not null,
  images jsonb not null default '[]'::jsonb,
  details jsonb not null default '[]'::jsonb,
  size_guide text not null default '',
  variants jsonb not null default '[]'::jsonb,
  rating numeric(3, 2) not null default 0,
  review_count integer not null default 0,
  source_url text not null default '',
  collections text[] not null default '{}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_category on public.products (category);
create index if not exists idx_products_in_stock on public.products (in_stock);
create index if not exists idx_products_sort_order on public.products (sort_order);

alter table public.products enable row level security;
revoke all on public.products from public, anon, authenticated, service_role;
grant select on public.products to anon, authenticated;
grant all on public.products to service_role;

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products for select
  to anon, authenticated
  using (true);

create table if not exists public.product_reviews (
  id uuid primary key default gen_random_uuid(),
  product_slug text,
  name text not null check (char_length(trim(name)) between 1 and 120),
  rating integer not null default 5 check (rating between 1 and 5),
  comment text not null check (char_length(trim(comment)) between 1 and 3000),
  approved boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.product_reviews enable row level security;
revoke all on public.product_reviews from public, anon, authenticated, service_role;
grant select, insert on public.product_reviews to anon, authenticated;
grant all on public.product_reviews to service_role;

drop policy if exists "Public can read approved reviews" on public.product_reviews;
create policy "Public can read approved reviews"
  on public.product_reviews for select
  to anon, authenticated
  using (approved = true);

drop policy if exists "Public can submit reviews" on public.product_reviews;
create policy "Public can submit reviews"
  on public.product_reviews for insert
  to anon, authenticated
  with check (approved = true);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  email text not null check (char_length(trim(email)) between 3 and 254),
  message text not null check (char_length(trim(message)) between 1 and 3000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;
revoke all on public.contact_messages from public, anon, authenticated, service_role;
grant insert on public.contact_messages to anon, authenticated;
grant all on public.contact_messages to service_role;

drop policy if exists "Public can submit contact messages" on public.contact_messages;
create policy "Public can submit contact messages"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(trim(email)) between 3 and 254),
  created_at timestamptz not null default now()
);

alter table public.newsletter_subscribers enable row level security;
revoke all on public.newsletter_subscribers from public, anon, authenticated, service_role;
grant insert on public.newsletter_subscribers to anon, authenticated;
grant all on public.newsletter_subscribers to service_role;

drop policy if exists "Public can subscribe to newsletter" on public.newsletter_subscribers;
create policy "Public can subscribe to newsletter"
  on public.newsletter_subscribers for insert
  to anon, authenticated
  with check (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do update set public = true;

drop policy if exists "Public can read product images" on storage.objects;
create policy "Public can read product images"
  on storage.objects for select
  to public
  using (bucket_id = 'product-images');

commit;
