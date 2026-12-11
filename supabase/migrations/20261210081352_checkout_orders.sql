begin;

create table public.checkout_orders (
  id uuid primary key default gen_random_uuid(),
  mode text not null check (mode in ('test', 'live')),
  attempt_hash text not null check (attempt_hash ~ '^[a-f0-9]{64}$'),
  request_hash text not null check (request_hash ~ '^[a-f0-9]{64}$'),
  currency text not null default 'INR' check (currency = 'INR'),
  subtotal_paise integer not null check (subtotal_paise > 0),
  shipping_paise integer not null check (shipping_paise >= 0),
  amount_paise integer generated always as (subtotal_paise + shipping_paise) stored,
  items jsonb not null check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 40),
  delivery jsonb not null check (jsonb_typeof(delivery) = 'object'),
  razorpay_order_id text check (razorpay_order_id ~ '^order_[A-Za-z0-9]+$'),
  razorpay_payment_id text check (razorpay_payment_id ~ '^pay_[A-Za-z0-9]+$'),
  shiprocket_order_id bigint check (shiprocket_order_id > 0),
  shiprocket_shipment_id bigint check (shiprocket_shipment_id > 0),
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  unique (mode, attempt_hash),
  unique (mode, razorpay_order_id),
  unique (mode, razorpay_payment_id),
  check ((shiprocket_order_id is null and shiprocket_shipment_id is null)
      or (shiprocket_order_id is not null and shiprocket_shipment_id is not null and razorpay_payment_id is not null and mode = 'live')),
  check ((razorpay_payment_id is null and paid_at is null)
      or (razorpay_payment_id is not null and paid_at is not null and razorpay_order_id is not null))
);

alter table public.checkout_orders enable row level security;
revoke all on public.checkout_orders from public, anon, authenticated, service_role;
grant select, insert on public.checkout_orders to service_role;
grant update (razorpay_order_id, razorpay_payment_id, paid_at, shiprocket_order_id, shiprocket_shipment_id) on public.checkout_orders to service_role;

commit;
