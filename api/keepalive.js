export default async function handler(request, response) {
  const origin = (process.env.CHECKOUT_PUBLIC_SUPABASE_URL ?? '').trim().replace(/\/$/, '');
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(origin)) {
    return response.status(503).json({ ok: false, error: 'CHECKOUT_PUBLIC_SUPABASE_URL is not configured.' });
  }
  try {
    const upstream = await fetch(origin + '/functions/v1/checkout?ping=1', {
      signal: AbortSignal.timeout(10_000)
    });
    const body = await upstream.json().catch(() => ({}));
    response.setHeader('Cache-Control', 'no-store');
    return response.status(upstream.ok ? 200 : 502).json({ ok: upstream.ok, ...body });
  } catch {
    response.setHeader('Cache-Control', 'no-store');
    return response.status(502).json({ ok: false, db: 'unreachable' });
  }
}
