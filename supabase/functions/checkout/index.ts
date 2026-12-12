import { checkout } from '../_shared/razorpay.mjs';

Deno.serve(async request => {
  if (request.method === 'GET' && new URL(request.url).searchParams.get('ping') === '1') {
    return checkout(request);
  }
  const origin = request.headers.get('origin');
  const allowed = (Deno.env.get('CHECKOUT_ORIGINS') ?? '').split(',').map(value => value.trim());
  if (!origin || !allowed.includes(origin)) {
    return Response.json({ error: 'This origin is unavailable for checkout.' }, { status: 403, headers: { Vary: 'Origin' } });
  }
  const cors = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin'
  };
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  const response = await checkout(request);
  for (const [name, value] of Object.entries(cors)) response.headers.set(name, value);
  return response;
});
