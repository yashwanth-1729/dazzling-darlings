# Dazzling Darlings storefront

Run the editable site with Node.js 18 or newer.

```sh
npm start
```

Open http://127.0.0.1:4173. The project has no package dependencies. Run `npm run check` for syntax checks.

To create a single HTML file that opens directly in a browser, run `node export-preview.mjs`. The export embeds its artwork and uses hash URLs. Both editions load the reference font families from Google Fonts when available.

## Reference coverage

This reconstruction follows the public custom domain. It includes the three-cut campaign, navigation, marquee, section reveals, homepage sections, journal and articles, help pages, collection filters, product details, wishlist, account preview, bag, and checkout preview.

The custom domain returned HTTP 503 for the two secondary campaign images and failed to load its product and review feeds during inspection. The ear cut uses a crop of the approved portrait. The wrist uses available product photography. The storefront ships with a verified SmartBiz snapshot of all 420 public listings and uses the original Amazon-hosted product photos. It includes 314 available and 106 sold-out listings, with the source categories and curated collections. Prices and stock reflect the captured snapshot. Reviews submitted in this copy, along with bags, wishlists, newsletter entries, and contact entries, are stored only in the current browser.

Regenerate the catalog module from captured public SmartBiz product-page records with `node scripts/import-smartbiz.mjs <snapshot.json> ...`. The importer validates the source listing count, stock totals, and verified collection membership. The Vercel build uses the checked-in snapshot.

## Checkout on Supabase

Supabase Postgres stores orders and Supabase Edge Functions run checkout, Razorpay
webhooks, and Shiprocket fulfillment. Vercel serves the storefront as static files.
Set only `CHECKOUT_PUBLIC_SUPABASE_URL` on the storefront build, using the project
URL. Do not send secret values to the storefront, chat, or the repository.

1. Apply the migration to the store's Supabase project. The order table is private
   to backend service access. Configure its Data API to expose the `public` schema.
2. Run `npm run prepare:checkout` to generate the Edge Functions' catalog snapshot
   before deploying them. Repeat whenever product prices or availability change.
   The production storefront and Edge Functions should use the same catalog source.
3. Set these project secrets in Supabase Edge Functions. Supabase supplies
   `SUPABASE_URL` and the default server key via `SUPABASE_SECRET_KEYS`.
   If the project uses a named secret key, set `CHECKOUT_DB_SECRET_KEY` explicitly.
4. Deploy `checkout`, `razorpay-webhook` and `shiprocket-fulfillment` using the
   checked-in function configuration. The checkout allows configured browser
   origins and uses a private guest attempt token for order lookup. Razorpay
   webhooks authenticate their raw request bodies. Fulfillment has its own
   server-side bearer token.
5. In Razorpay Test Mode, register
   `https://PROJECT_REF.supabase.co/functions/v1/razorpay-webhook` with the same
   webhook secret and subscribe to `payment.captured` and `order.paid`.
   Point a storefront preview at the test project and use sample delivery details.
   Use separate Supabase projects or branches for test and live configuration.

| Supabase environment variable | Value |
| --- | --- |
| `CHECKOUT_MODE` | `test` for sandbox or `live` after approved launch |
| `CHECKOUT_ORIGINS` | Comma-separated exact storefront URLs, without trailing slashes |
| `CHECKOUT_SHIPPING_PAISE` | Flat India delivery charge in paise, required for live |
| `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` | Matching keys for the configured mode |
| `RAZORPAY_WEBHOOK_SECRET` | The secret entered in the webhook dashboard for that mode |
| `SHIPROCKET_API_EMAIL` and `SHIPROCKET_API_PASSWORD` | Dedicated Shiprocket API user credentials |
| `SHIPROCKET_PICKUP_LOCATION` | Exact name of a configured pickup location |
| `SHIPROCKET_FULFILLMENT_TOKEN` | Random bearer token of at least 32 characters, for trusted operators |
| `SHIPROCKET_ENABLED` | Set to `1` when the merchant is ready to create live Shiprocket orders |

A trusted operator calls `POST /functions/v1/shiprocket-fulfillment` with
`X-Fulfillment-Token` and JSON `{"orderId":"<store order UUID>","package":{"length":14,"breadth":10,"height":6,"weight":0.25}}`,
using actual dimensions in cm and packed weight in kg. The endpoint creates a
prepaid order and saves the Shiprocket order and shipment IDs. It does not
assign a courier, create an AWB, book pickup, or fire automatically on payment.
Use Shiprocket for those operations. Successful checkout and webhook processing
share the same conditional paid-order update so retries do not record a second payment.
To check Shiprocket credentials without creating an order, send
`{"action":"check-connection"}` to the fulfillment endpoint. The Supabase
Dashboard function tester can run this check as `service_role`.

Before launch, confirm the merchant's website approval, delivery policy and fees,
privacy and sales terms, and the inventory and fulfillment process. Validate a
test payment through to a saved order and delivered webhook. Test checkout does
not trigger Shiprocket, even if Shiprocket credentials are configured.

## SEO foundation

The storefront build generates `sitemap.xml` from the catalog and public routes.
`robots.txt` points to it, and checkout, cart, wishlist and account send noindex
headers. Route-specific server-rendered metadata, product structured data and
Search Console setup are follow-up SEO work.
