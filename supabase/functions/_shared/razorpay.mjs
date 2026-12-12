import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import process from 'node:process';
import { Buffer } from 'node:buffer';
import { products } from './catalog.generated.mjs';
import { ordersDatabase } from './checkout-orders.mjs';
import { shippingForPin, shippingRange, validIndiaPin } from './shipping.mjs';

const catalog = new Map(products.map(product => [product.slug, product]));
const orderPattern = /^order_[a-zA-Z0-9]+$/;
const paymentPattern = /^pay_[a-zA-Z0-9]+$/;
const currency = 'INR';

class CheckoutError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function respond(status, data, headers = {}) {
  return Response.json(data, { status, headers: {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers
  } });
}

function sign(secret, data) {
  return createHmac('sha256', secret).update(data).digest('hex');
}

function matches(actual, expected) {
  return typeof actual === 'string' && /^[a-f0-9]{64}$/.test(actual)
    && timingSafeEqual(Buffer.from(actual, 'hex'), Buffer.from(expected, 'hex'));
}

export async function readBody(request) {
  let length = 0;
  const chunks = [];
  for await (const chunk of request.body ?? []) {
    length += chunk.byteLength;
    if (length > 64 * 1024) throw new CheckoutError(413, 'Request is too large.');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

function decode(body) {
  try {
    const value = JSON.parse(body);
    if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  } catch {
    // The caller receives the same response for invalid JSON or shape.
  }
  throw new CheckoutError(400, 'Invalid request.');
}

function merchant() {
  const {
    RAZORPAY_KEY_ID: key, RAZORPAY_KEY_SECRET: secret, CHECKOUT_MODE: mode,
    RAZORPAY_WEBHOOK_SECRET: webhookSecret, CHECKOUT_SHIPPING_PAISE
  } = process.env;
  const configuredShipping = CHECKOUT_SHIPPING_PAISE ?? (mode === 'test' ? '0' : '');
  const shippingPaise = Number(configuredShipping);
  const db = ordersDatabase();
  if (!['test', 'live'].includes(mode) || !new RegExp('^rzp_' + mode + '_[a-zA-Z0-9]+$').test(key || '')
    || !secret || products.length === 0 || !db || !/^\d{1,7}$/.test(configuredShipping)
    || (mode === 'live' && !webhookSecret)) return null;
  return { key, secret, mode, webhookSecret, shippingPaise, db };
}

async function razorpay({ key, secret }, path, body) {
  const result = await fetch('https://api.razorpay.com/v1/' + path, {
    method: body ? 'POST' : 'GET',
    headers: {
      Authorization: 'Basic ' + Buffer.from(key + ':' + secret).toString('base64'),
      'Content-Type': 'application/json'
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(12_000)
  });
  if (!result.ok) throw new CheckoutError(502, 'Razorpay is temporarily unavailable.');
  return result.json();
}

async function quote(items, db) {
  if (!Array.isArray(items) || items.length < 1 || items.length > 40) {
    throw new CheckoutError(400, 'Your bag must contain between 1 and 40 different pieces.');
  }
  const slugs = items.map(item => typeof item?.slug === 'string' ? item.slug : '').filter(Boolean);
  let liveMap = null;
  if (db && slugs.length === items.length) {
    try {
      const rows = await db.findProducts([...new Set(slugs)]);
      if (Array.isArray(rows) && rows.length > 0) {
        liveMap = new Map(rows.map(r => [r.slug, { slug: r.slug, sku: r.sku, name: r.name, price: Number(r.price), inStock: Boolean(r.in_stock) }]));
      }
    } catch {
      liveMap = null;
    }
  }
  const source = liveMap ?? catalog;
  const seen = new Set();
  return items.map(item => {
    const product = source.get(item?.slug);
    const quantity = item?.quantity;
    const unitAmount = Math.round(product?.price * 100);
    if (!product?.inStock || !Number.isSafeInteger(unitAmount) || unitAmount <= 0
      || !Number.isInteger(quantity) || quantity < 1 || quantity > 99 || seen.has(product.slug)) {
      throw new CheckoutError(400, 'A piece in your bag is unavailable or has an invalid quantity.');
    }
    seen.add(product.slug);
    return { slug: product.slug, sku: product.sku, name: product.name, quantity, unitAmount };
  });
}

const attemptPattern = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const digest = data => createHash('sha256').update(data).digest('hex');

function deliveryDetails(input) {
  const fields = { firstName: 60, lastName: 60, email: 254, phone: 16, address: 180, address2: 180, city: 70, state: 70, pin: 6 };
  const delivery = {};
  for (const [name, max] of Object.entries(fields)) {
    const value = typeof input?.[name] === 'string' ? input[name].trim() : '';
    if ((!value && name !== 'address2') || value.length > max || /[\x00-\x1f\x7f]/.test(value)) {
      throw new CheckoutError(400, 'Complete the delivery details.');
    }
    delivery[name] = value;
  }
  delivery.phone = delivery.phone.replace(/^\+91\s*/, '').replace(/[ -]/g, '');
  if (!/^[0-9]{10}$/.test(delivery.phone) || !/^[1-9]\d{5}$/.test(delivery.pin)
    || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(delivery.email)) {
    throw new CheckoutError(400, 'Enter a valid email, Indian mobile number and six-digit PIN code.');
  }
  return { ...delivery, country: 'India' };
}

function confirmedPayment(payment, order) {
  return paymentPattern.test(payment?.id || '') && payment.status === 'captured'
    && payment.order_id === order.razorpay_order_id
    && payment.amount === order.amount_paise && payment.currency === order.currency;
}

export async function confirmShippablePayment(order) {
  const config = merchant();
  if (config?.mode !== 'live' || !paymentPattern.test(order.razorpay_payment_id || '')) return false;
  const payment = await razorpay(config, 'payments/' + order.razorpay_payment_id);
  return confirmedPayment(payment, order) && payment.id === order.razorpay_payment_id && payment.amount_refunded === 0;
}

function orderStatus(order) {
  return { captured: Boolean(order.razorpay_payment_id), reference: order.id };
}

function checkoutDetails(config, order) {
  return {
    ...orderStatus(order), key: config.key, orderId: order.razorpay_order_id,
    amount: order.amount_paise, currency: order.currency
  };
}

async function startOrder(config, data, attemptHash) {
  const lines = (await quote(data.items, config.db)).sort((a, b) => a.slug.localeCompare(b.slug));
  const delivery = deliveryDetails(data.delivery);
  const requestHash = digest(JSON.stringify({
    items: lines.map(({ slug, quantity }) => [slug, quantity]), delivery
  }));
  const shipping = shippingForPin(delivery.pin, config.shippingPaise);
  if (!shipping) throw new CheckoutError(400, 'Enter a valid six-digit Indian PIN code.');
  const subtotal = lines.reduce((total, line) => total + line.unitAmount * line.quantity, 0);
  const amount = subtotal + shipping.paise;
  if (!Number.isSafeInteger(amount) || amount > 2_147_483_647) throw new CheckoutError(400, 'The bag total is too large.');

  let order = await config.db.reserve({
    mode: config.mode, attempt_hash: attemptHash, request_hash: requestHash,
    subtotal_paise: subtotal, shipping_paise: shipping.paise, items: lines, delivery
  });
  if (order.request_hash !== requestHash) {
    throw new CheckoutError(409, 'This checkout attempt has different delivery details or items. Restore the original details or start a new checkout.');
  }
  if (!order.razorpay_order_id) {
    const provider = await razorpay(config, 'orders', {
      amount: order.amount_paise, currency, partial_payment: false,
      receipt: 'dd_' + order.id.replaceAll('-', ''),
      notes: { storefront: 'dazzling-darlings', reference: order.id }
    });
    if (!orderPattern.test(provider.id || '') || provider.amount !== order.amount_paise || provider.currency !== currency) {
      throw new CheckoutError(502, 'Razorpay returned an unexpected order.');
    }
    // Only the persisted provider order is returned to the browser, even on concurrent retries.
    order = await config.db.bind(order, provider.id);
  }
  return checkoutDetails(config, order);
}

async function reconcile(config, order, paymentId) {
  if (order.razorpay_payment_id || !order.razorpay_order_id) return order;
  const payments = paymentId
    ? [await razorpay(config, 'payments/' + paymentId)]
    : (await razorpay(config, 'orders/' + order.razorpay_order_id + '/payments')).items;
  const captured = payments.find(payment => confirmedPayment(payment, order));
  return captured ? config.db.recordPayment(order, captured.id) : order;
}

export async function checkout(request) {
  const config = merchant();
  if (request.method === 'GET') {
    const url = new URL(request.url);
    if (url.searchParams.get('ping') === '1') {
      const db = ordersDatabase();
      if (!db) return respond(503, { ok: false, db: 'unconfigured' });
      try {
        await db.ping();
        return respond(200, { ok: true, db: 'connected' });
      } catch {
        return respond(502, { ok: false, db: 'unreachable' });
      }
    }
    if (!config) return respond(200, { mode: 'disabled' });
    const pin = url.searchParams.get('pin');
    const quoteResult = validIndiaPin(pin) ? shippingForPin(pin, config.shippingPaise) : null;
    return respond(200, {
      mode: config.mode,
      shippingPaise: config.shippingPaise,
      shipping: config.shippingPaise > 0
        ? { mode: 'flat', minPaise: config.shippingPaise, maxPaise: config.shippingPaise }
        : shippingRange,
      ...(quoteResult ? { quote: quoteResult } : {})
    });
  }
  if (request.method !== 'POST') {
    return respond(405, { error: 'Method not allowed.' }, { Allow: 'GET, POST' });
  }
  if (!config) return respond(503, { error: 'Checkout is unavailable.' });
  try {
    if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type') || '')) {
      throw new CheckoutError(415, 'Expected a JSON request.');
    }
    const data = decode(await readBody(request));
    if (typeof data.attempt !== 'string' || !attemptPattern.test(data.attempt)) {
      throw new CheckoutError(400, 'Invalid checkout attempt.');
    }
    const hash = digest(data.attempt);
    if (data.action === 'start') return respond(200, await startOrder(config, data, hash));
    if (!['verify', 'status', 'resume'].includes(data.action)) throw new CheckoutError(400, 'Invalid checkout action.');
    const order = await config.db.findAttempt(config.mode, hash);
    if (!order) throw new CheckoutError(404, 'Checkout order not found.');
    if (data.action === 'verify' && (!order.razorpay_order_id || !paymentPattern.test(data.paymentId || '')
      || !matches(data.signature, sign(config.secret, order.razorpay_order_id + '|' + data.paymentId)))) {
      throw new CheckoutError(400, 'Payment signature could not be verified.');
    }
    const current = await reconcile(config, order, data.action === 'verify' ? data.paymentId : undefined);
    if (data.action === 'resume' && !current.razorpay_order_id) {
      throw new CheckoutError(409, 'The payment window was not created. Return to checkout and submit your delivery details again.');
    }
    return respond(200, data.action === 'resume' ? checkoutDetails(config, current) : orderStatus(current));
  } catch (error) {
    return respond(error.status || 502, { error: error.status ? error.message : 'Checkout is temporarily unavailable.' });
  }
}

export async function webhook(request) {
  if (request.method !== 'POST') {
    return respond(405, { error: 'Method not allowed.' }, { Allow: 'POST' });
  }
  const config = merchant();
  if (!config?.webhookSecret) return respond(503, { error: 'Webhook is unavailable.' });
  try {
    const raw = await readBody(request);
    if (!matches(request.headers.get('x-razorpay-signature'), sign(config.webhookSecret, raw))) {
      throw new CheckoutError(401, 'Invalid webhook signature.');
    }
    const event = decode(raw);
    if (['payment.captured', 'order.paid'].includes(event.event)) {
      const payment = event.payload?.payment?.entity;
      if (!orderPattern.test(payment?.order_id || '') || !paymentPattern.test(payment?.id || '')) {
        throw new CheckoutError(400, 'Invalid payment event.');
      }
      const order = await config.db.findPaymentOrder(config.mode, payment.order_id);
      if (order) {
        if (!confirmedPayment(payment, order)) throw new CheckoutError(409, 'Payment does not match the order.');
        await config.db.recordPayment(order, payment.id);
      }
    }
    return respond(200, { received: true });
  } catch (error) {
    return respond(error.status || 502, { error: 'Webhook could not be processed.' });
  }
}
