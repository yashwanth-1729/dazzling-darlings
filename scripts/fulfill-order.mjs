import process from 'node:process';

const baseUrl = (process.env.CHECKOUT_PUBLIC_SUPABASE_URL ?? '').trim().replace(/\/$/, '');
const token = (process.env.SHIPROCKET_FULFILLMENT_TOKEN ?? '').trim();

if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(baseUrl)) {
  console.error('Set CHECKOUT_PUBLIC_SUPABASE_URL to https://<project-ref>.supabase.co');
  process.exit(1);
}
if (token.length < 32) {
  console.error('Set SHIPROCKET_FULFILLMENT_TOKEN to your 32+ character fulfillment bearer token.');
  process.exit(1);
}

const args = process.argv.slice(2);
let payload;

if (args.includes('--check')) {
  payload = { action: 'check-connection' };
} else {
  const orderId = args.find(arg => !arg.startsWith('--'));
  const readNum = flag => {
    const idx = args.indexOf(flag);
    return idx >= 0 ? Number(args[idx + 1]) : NaN;
  };
  const parcel = {
    length: readNum('--length'),
    breadth: readNum('--breadth'),
    height: readNum('--height'),
    weight: readNum('--weight')
  };
  if (!orderId || !Object.values(parcel).every(v => Number.isFinite(v) && v > 0)) {
    console.error('Usage:');
    console.error('  node scripts/fulfill-order.mjs --check');
    console.error('  node scripts/fulfill-order.mjs <order-uuid> --length 14 --breadth 10 --height 6 --weight 0.25');
    process.exit(1);
  }
  payload = { orderId, package: parcel };
}

const response = await fetch(baseUrl + '/functions/v1/shiprocket-fulfillment', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-Fulfillment-Token': token
  },
  body: JSON.stringify(payload)
});

const result = await response.json().catch(() => ({}));
console.log(JSON.stringify({ status: response.status, ...result }, null, 2));
if (!response.ok) process.exit(1);
