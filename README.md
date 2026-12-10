# Dazzling Darlings storefront

Run the editable site with Node.js 18 or newer.

```sh
npm start
```

Open http://127.0.0.1:4173. The project has no package dependencies. Run `npm run check` for syntax checks.

To create a single HTML file that opens directly in a browser, run `node export-preview.mjs`. The export embeds its artwork and uses hash URLs. Both editions load the reference font families from Google Fonts when available.

## Reference coverage

This reconstruction follows the public custom domain. It includes the three-cut campaign, navigation, marquee, section reveals, homepage sections, journal and articles, help pages, collection filters, product details, wishlist, account preview, bag, and checkout preview.

The custom domain returned HTTP 503 for the two secondary campaign images and failed to load its product and review feeds during inspection. The ear cut uses a crop of the approved portrait. The wrist uses available product photography. The storefront ships with a verified SmartBiz snapshot of all 420 public listings and uses the original Amazon-hosted product photos. It includes 314 available and 106 sold-out listings, with the source categories and curated collections. Prices and stock reflect the captured snapshot. Reviews submitted in this copy, along with bags, wishlists, newsletter entries, and contact entries, are stored only in the current browser. Checkout remains in preview mode, as on the reference.

Regenerate the catalog module from captured public SmartBiz product-page records with `node scripts/import-smartbiz.mjs <snapshot.json> ...`. The importer validates the source listing count, stock totals, and verified collection membership. The Vercel build uses the checked-in snapshot.

## Razorpay test checkout

The Vercel functions serve `/api/checkout` and `/api/razorpay-webhook`. The local
Node server uses the same handlers. Checkout stays disabled unless the server has
`RAZORPAY_TEST_CHECKOUT=1`, a test-mode `RAZORPAY_KEY_ID`, and
`RAZORPAY_KEY_SECRET`. Set these on a test deployment. Supply
`RAZORPAY_TEST_WEBHOOK_SECRET` separately for signed Test Mode webhooks.
Never put secrets in the public directory or git.

The test flow prices the bag from the imported catalog, creates an INR order,
verifies the checkout signature, and checks for a captured payment in Razorpay.
It does not collect shipping details, ship orders, or allow live keys. The test
webhook validates delivery without changing payment or order state. A live
launch requires current pricing and inventory, a fulfillment workflow with
durable order records, and approved live merchant settings.
