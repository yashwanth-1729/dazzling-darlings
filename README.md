# Dazzling Darlingss — Full-Stack D2C Jewellery Storefront & Admin Suite

Production e-commerce platform built for **Dazzling Darlingss** (an Indian anti-tarnish fashion jewellery brand), live at **[https://dazzlingdarlingss.com](https://dazzlingdarlingss.com)**.

## Architecture & Highlights

- **Editorial Storefront (Zero-Framework ES Modules):** Fast, responsive storefront deployed on Vercel with client-side routing, real-time search, category & curated collection filters, product galleries, wishlist, persistent bag, customer reviews, contact form, newsletter signup, and full Indian e-commerce legal policy pages (Privacy, Terms, Shipping & Delivery, Cancellation & Refunds).
- **Supabase Cloud Backend (PostgreSQL + Storage + Deno Edge Functions):**
  - **Live Catalog (`public.products`):** 420+ SKUs hydrated live from Supabase PostgreSQL with Row Level Security (RLS), backed by 900+ WebP-optimized product images hosted on Supabase Storage (`product-images` bucket).
  - **Live Payments (`checkout` & `razorpay-webhook`):** Server-side cart validation against live database prices and stock before creating Razorpay orders, paired with raw-body HMAC-SHA256 webhook verification (`payment.captured`, `order.paid`) and idempotent order persistence.
  - **Logistics & Fulfillment (`shiprocket-fulfillment`):** PIN-code zone-based delivery pricing across India (`₹49` Dehradun, `₹69` North & NCR, `₹79` Rest of India, `₹99` Northeast / J&K / Islands) and authenticated Shiprocket order/shipment creation.
- **Mobile-First Admin Operations Portal (`/admin`):**
  - Standalone authenticated portal backed by the `admin-api` Edge Function with timing-safe credential verification and HMAC-SHA256 signed 24-hour Bearer sessions.
  - **Analytics Dashboard:** Gross revenue, adjustable-margin net profit estimates, revenue/profit trend chart, category breakdown, and an interactive animated India purchasing hotspot map.
  - **Orders & Community:** Searchable/filterable order table (card layout on mobile) with 1-click Shiprocket dispatch, plus review moderation, contact messages, and newsletter subscribers.
  - **Product Manager:** Live CRUD for all products — name, INR selling price, MRP, category, finish, inline stock toggle, curated collections, and browser-side WebP compression/upload directly to Supabase Storage.
- **Production Operations:** Custom domain DNS on Vercel, automated Supabase keep-alive pipelines (daily Vercel Cron + GitHub Actions workflow), and `noindex` headers on transactional & admin routes.

## Tech Stack

- **Frontend:** Vanilla JavaScript (ES Modules), HTML5, CSS3
- **Backend & Database:** Supabase PostgreSQL (RLS), Supabase Storage, Deno Edge Functions
- **Payments & Shipping:** Razorpay Checkout & Webhooks, Shiprocket API
- **Deployment & Automation:** Vercel, Vercel Cron, GitHub Actions

## Local Development

Requires Node.js 18+.

```sh
npm start
```

Open `http://127.0.0.1:4173` (and `http://127.0.0.1:4173/admin` for the admin portal).

Run syntax checks across storefront, admin, scripts, and Edge Function modules:

```sh
npm run check
```

## Production Environment & Secrets

- **Vercel Environment Variables (public build config only):**
  - `CHECKOUT_PUBLIC_SUPABASE_URL` — Supabase project URL
  - `CHECKOUT_PUBLIC_SUPABASE_KEY` — Supabase publishable key (read-only/public RLS operations)
- **Supabase Edge Function Secrets (server-only, never committed):**
  - `CHECKOUT_ORIGINS`, `CHECKOUT_MODE`
  - `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`
  - `SHIPROCKET_ENABLED`, `SHIPROCKET_API_EMAIL`, `SHIPROCKET_API_PASSWORD`, `SHIPROCKET_PICKUP_LOCATION`, `SHIPROCKET_FULFILLMENT_TOKEN`
  - `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`
