import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import process from 'node:process';
import { Buffer } from 'node:buffer';

const tokenTtlMs = 24 * 60 * 60 * 1000;

function respond(status, data, headers = {}) {
  return Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...headers
    }
  });
}

function safeEqual(actual, expected) {
  if (typeof actual !== 'string' || typeof expected !== 'string' || !expected) return false;
  const hash = v => createHash('sha256').update(v).digest();
  return timingSafeEqual(hash(actual), hash(expected));
}

function supabaseConfig() {
  const { SUPABASE_URL: url, SUPABASE_SECRET_KEYS = '{}', CHECKOUT_DB_SECRET_KEY } = process.env;
  let defaultKey;
  try { defaultKey = JSON.parse(SUPABASE_SECRET_KEYS).default; } catch { defaultKey = undefined; }
  const key = CHECKOUT_DB_SECRET_KEY ?? defaultKey;
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url || '') || !key?.startsWith('sb_secret_')) return null;
  return { url: url.replace(/\/$/, ''), key };
}

function adminConfig() {
  const { ADMIN_USERNAME: username, ADMIN_PASSWORD: password, ADMIN_SESSION_SECRET: secret } = process.env;
  if (!username || !password || !secret || secret.length < 32) return null;
  return { username, password, secret };
}

function signToken(username, secret) {
  const payload = Buffer.from(JSON.stringify({ u: username, exp: Date.now() + tokenTtlMs })).toString('base64url');
  const sig = createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token, secret) {
  if (typeof token !== 'string' || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = createHmac('sha256', secret).update(payload).digest('base64url');
  if (!safeEqual(sig, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (typeof data?.exp !== 'number' || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

async function sbRest(sb, path, { method = 'GET', body, prefer } = {}) {
  const res = await fetch(`${sb.url}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: sb.key,
      'Content-Type': 'application/json',
      ...(prefer ? { Prefer: prefer } : {})
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(12_000)
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Database error (${res.status}): ${text.slice(0, 180)}`);
  }
  if (res.status === 204) return null;
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96);
}

function normalizeProduct(input, existing = null) {
  const name = typeof input.name === 'string' ? input.name.trim() : existing?.name || '';
  if (!name || name.length > 180) throw new Error('Enter a valid product name.');
  const price = Math.round(Number(input.price ?? existing?.price));
  if (!Number.isSafeInteger(price) || price <= 0 || price > 10_000_000) {
    throw new Error('Enter a valid price in INR.');
  }
  const mrpRaw = input.mrp !== undefined && input.mrp !== '' ? Math.round(Number(input.mrp)) : (existing?.mrp ?? price);
  const mrp = Number.isSafeInteger(mrpRaw) && mrpRaw >= price ? mrpRaw : price;
  const category = typeof input.category === 'string' && input.category.trim()
    ? input.category.trim() : (existing?.category || 'necklaces');
  const slug = existing?.slug || slugify(input.slug || name) || ('piece-' + randomUUID().slice(0, 8));
  const sku = existing?.sku || (typeof input.sku === 'string' && input.sku.trim() ? input.sku.trim() : randomUUID());
  const images = Array.isArray(input.images)
    ? input.images.map(u => String(u || '').trim()).filter(u => /^https?:\/\/|^\//.test(u))
    : (existing?.images || []);
  const primary = typeof input.image === 'string' && /^https?:\/\/|^\//.test(input.image.trim())
    ? input.image.trim() : (images[0] || existing?.image || '');
  if (!primary) throw new Error('Add at least one product image.');
  const orderedImages = [primary, ...images.filter(u => u !== primary)];
  const collections = Array.isArray(input.collections)
    ? [...new Set(input.collections.map(c => String(c || '').trim()).filter(Boolean))]
    : (existing?.collections || []);
  const finish = input.finish === 'gold' || input.finish === 'silver' ? input.finish : null;
  const description = typeof input.description === 'string' ? input.description.trim() : (existing?.description ?? name);
  const in_stock = input.in_stock !== undefined ? Boolean(input.in_stock) : (existing?.in_stock ?? true);

  return {
    slug,
    sku,
    name,
    category,
    source_category: input.source_category ?? existing?.source_category ?? category,
    description,
    finish,
    price,
    mrp,
    in_stock,
    image: primary,
    images: orderedImages,
    collections,
    updated_at: new Date().toISOString()
  };
}

export async function handleAdmin(request) {
  const authCfg = adminConfig();
  const sb = supabaseConfig();
  if (!authCfg || !sb) return respond(503, { error: 'Admin service is not configured.' });

  if (request.method === 'POST') {
    let body;
    try {
      const raw = await request.text();
      if (raw.length > 7 * 1024 * 1024) return respond(413, { error: 'Payload too large (max ~4.5 MB image).' });
      body = JSON.parse(raw);
    } catch {
      return respond(400, { error: 'Invalid JSON request.' });
    }

    if (body?.action === 'login') {
      const okUser = safeEqual(String(body.username || '').trim(), authCfg.username);
      const okPass = safeEqual(String(body.password || ''), authCfg.password);
      if (!okUser || !okPass) {
        return respond(401, { error: 'Invalid username or password.' });
      }
      return respond(200, {
        token: signToken(authCfg.username, authCfg.secret),
        username: authCfg.username,
        expiresIn: tokenTtlMs
      });
    }

    const authHeader = request.headers.get('authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const session = verifyToken(token, authCfg.secret);
    if (!session) return respond(401, { error: 'Session expired. Please sign in again.' });

    try {
      if (body?.action === 'create-product') {
        const record = normalizeProduct(body.product || {});
        const created = await sbRest(sb, 'products', {
          method: 'POST',
          prefer: 'return=representation',
          body: { ...record, sort_order: -Math.floor(Date.now() / 1000) }
        });
        return respond(201, { product: created?.[0] ?? record });
      }

      if (body?.action === 'update-product') {
        const slug = String(body.slug || '').trim();
        if (!slug) return respond(400, { error: 'Product slug is required.' });
        const found = await sbRest(sb, `products?select=*&slug=eq.${encodeURIComponent(slug)}&limit=1`);
        const existing = found?.[0];
        if (!existing) return respond(404, { error: 'Product not found.' });
        const patch = normalizeProduct(body.product || {}, existing);
        delete patch.slug;
        delete patch.sku;
        const updated = await sbRest(sb, `products?slug=eq.${encodeURIComponent(slug)}`, {
          method: 'PATCH',
          prefer: 'return=representation',
          body: patch
        });
        return respond(200, { product: updated?.[0] ?? { ...existing, ...patch } });
      }

      if (body?.action === 'delete-product') {
        const slug = String(body.slug || '').trim();
        if (!slug) return respond(400, { error: 'Product slug is required.' });
        await sbRest(sb, `products?slug=eq.${encodeURIComponent(slug)}`, {
          method: 'DELETE',
          prefer: 'return=minimal'
        });
        return respond(200, { deleted: slug });
      }

      if (body?.action === 'upload-image') {
        const dataUrl = String(body.dataUrl || '');
        const match = dataUrl.match(/^data:(image\/(?:webp|jpeg|png));base64,([A-Za-z0-9+/=]+)$/);
        if (!match) return respond(400, { error: 'Upload a valid JPG, PNG, or WebP image.' });
        const [, contentType, base64] = match;
        const buffer = Buffer.from(base64, 'base64');
        if (buffer.byteLength > 4.5 * 1024 * 1024) {
          return respond(413, { error: 'Image must be smaller than 4.5 MB.' });
        }
        const ext = contentType === 'image/png' ? 'png' : contentType === 'image/jpeg' ? 'jpg' : 'webp';
        const filename = `admin-${Date.now()}-${randomUUID().slice(0, 8)}.${ext}`;
        const uploadRes = await fetch(`${sb.url}/storage/v1/object/product-images/${filename}`, {
          method: 'POST',
          headers: {
            apikey: sb.key,
            Authorization: 'Bearer ' + sb.key,
            'Content-Type': contentType,
            'Cache-Control': 'public, max-age=31536000, immutable',
            'x-upsert': 'true'
          },
          body: buffer,
          signal: AbortSignal.timeout(20_000)
        });
        if (!uploadRes.ok) {
          const errText = await uploadRes.text().catch(() => '');
          throw new Error(`Storage upload failed (${uploadRes.status}): ${errText.slice(0, 120)}`);
        }
        return respond(200, {
          url: `${sb.url}/storage/v1/object/public/product-images/${filename}`,
          filename
        });
      }

      if (body?.action === 'delete-review') {
        const id = String(body.id || '').trim();
        if (!id) return respond(400, { error: 'Review id is required.' });
        await sbRest(sb, `product_reviews?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE', prefer: 'return=minimal' });
        return respond(200, { deleted: id });
      }

      if (body?.action === 'save-site-content') {
        const key = String(body.key || '').trim();
        const allowedKeys = ['home', 'about', 'blog', 'faqs', 'contact'];
        if (!allowedKeys.includes(key)) {
          return respond(400, { error: 'Invalid content section key.' });
        }
        if (!body.data || typeof body.data !== 'object') {
          return respond(400, { error: 'Content data must be a valid object.' });
        }
        const saved = await sbRest(sb, 'site_content?on_conflict=key', {
          method: 'POST',
          prefer: 'resolution=merge-duplicates,return=representation',
          body: {
            key,
            data: body.data,
            updated_at: new Date().toISOString()
          }
        });
        return respond(200, { key, record: saved?.[0] ?? { key, data: body.data } });
      }

      if (body?.action === 'reset-site-content') {
        const key = String(body.key || '').trim();
        const allowedKeys = ['home', 'about', 'blog', 'faqs', 'contact'];
        if (!allowedKeys.includes(key)) {
          return respond(400, { error: 'Invalid content section key.' });
        }
        await sbRest(sb, `site_content?key=eq.${encodeURIComponent(key)}`, {
          method: 'DELETE',
          prefer: 'return=minimal'
        });
        return respond(200, { reset: key });
      }

      if (body?.action === 'fulfill-order') {
        const token = process.env.SHIPROCKET_FULFILLMENT_TOKEN;
        if (!token) return respond(503, { error: 'Shiprocket fulfillment token is not configured.' });
        const res = await fetch(`${sb.url}/functions/v1/shiprocket-fulfillment`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Fulfillment-Token': token
          },
          body: JSON.stringify({ orderId: body.orderId, package: body.package }),
          signal: AbortSignal.timeout(15_000)
        });
        const data = await res.json().catch(() => ({}));
        return respond(res.status, data);
      }

      return respond(400, { error: 'Unknown admin action.' });
    } catch (error) {
      return respond(400, { error: error.message || 'Admin request failed.' });
    }
  }

  if (request.method === 'GET') {
    const authHeader = request.headers.get('authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const session = verifyToken(token, authCfg.secret);
    if (!session) return respond(401, { error: 'Unauthorized.' });

    const resource = new URL(request.url).searchParams.get('resource') || 'dashboard';
    try {
      if (resource === 'site-content') {
        const rows = await sbRest(sb, 'site_content?select=key,data,updated_at');
        const content = {};
        for (const row of (rows || [])) {
          if (row?.key) content[row.key] = row.data;
        }
        return respond(200, { content });
      }
      if (resource === 'products') {
        const products = await sbRest(sb, 'products?select=*&order=sort_order.asc&limit=1000');
        return respond(200, { products: products || [] });
      }
      if (resource === 'dashboard') {
        const [orders, products, reviews, messages, subscribers] = await Promise.all([
          sbRest(sb, 'checkout_orders?select=id,mode,currency,subtotal_paise,shipping_paise,amount_paise,items,delivery,razorpay_order_id,razorpay_payment_id,shiprocket_order_id,shiprocket_shipment_id,created_at,paid_at&order=created_at.desc&limit=500'),
          sbRest(sb, 'products?select=slug,name,category,price,in_stock&limit=1000'),
          sbRest(sb, 'product_reviews?select=*&order=created_at.desc&limit=100'),
          sbRest(sb, 'contact_messages?select=*&order=created_at.desc&limit=100'),
          sbRest(sb, 'newsletter_subscribers?select=*&order=created_at.desc&limit=200')
        ]);
        return respond(200, {
          username: session.u,
          orders: orders || [],
          products: products || [],
          reviews: reviews || [],
          messages: messages || [],
          subscribers: subscribers || []
        });
      }
      return respond(400, { error: 'Unknown resource.' });
    } catch (error) {
      return respond(502, { error: error.message || 'Failed to load admin data.' });
    }
  }

  return respond(405, { error: 'Method not allowed.' }, { Allow: 'GET, POST' });
}
