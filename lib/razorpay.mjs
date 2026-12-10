import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { catalogImported, products } from '../public/catalog.js';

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

function respond(response, status, data) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  }).end(JSON.stringify(data));
}

function sign(secret, data) {
  return createHmac('sha256', secret).update(data).digest('hex');
}

function matches(actual, expected) {
  return typeof actual === 'string' && /^[a-f0-9]{64}$/.test(actual)
    && timingSafeEqual(Buffer.from(actual, 'hex'), Buffer.from(expected, 'hex'));
}

async function readBody(request) {
  let length = 0;
  const chunks = [];
  for await (const chunk of request) {
    length += chunk.length;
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
  const { RAZORPAY_KEY_ID: key, RAZORPAY_KEY_SECRET: secret, RAZORPAY_TEST_CHECKOUT } = process.env;
  return RAZORPAY_TEST_CHECKOUT === '1' && /^rzp_test_[a-zA-Z0-9]+$/.test(key || '') && secret && catalogImported
    ? { key, secret }
    : null;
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

function quote(items) {
  if (!Array.isArray(items) || items.length < 1 || items.length > 40) {
    throw new CheckoutError(400, 'Your bag must contain between 1 and 40 different pieces.');
  }
  const seen = new Set();
  return items.map(item => {
    const product = catalog.get(item?.slug);
    const quantity = item?.quantity;
    const unitAmount = Math.round(product?.price * 100);
    if (!product?.inStock || !Number.isSafeInteger(unitAmount) || unitAmount <= 0
      || !Number.isInteger(quantity) || quantity < 1 || quantity > 99 || seen.has(product.slug)) {
      throw new CheckoutError(400, 'A piece in your bag is unavailable or has an invalid quantity.');
    }
    seen.add(product.slug);
    return { slug: product.slug, quantity, unitAmount };
  });
}

function orderProof(merchantConfig, orderId, amount) {
  return sign(merchantConfig.secret, `dazzling-darlings:test:${orderId}:${amount}`);
}

function confirmedPayment(payment, orderId, amount) {
  return payment?.status === 'captured' && payment.order_id === orderId
    && payment.amount === amount && payment.currency === currency;
}

export async function checkout(request, response) {
  const config = merchant();
  if (request.method === 'GET') return respond(response, 200, { mode: config ? 'test' : 'disabled' });
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'GET, POST');
    return respond(response, 405, { error: 'Method not allowed.' });
  }
  if (!config) return respond(response, 503, { error: 'Checkout is unavailable.' });
  try {
    if (!/^application\/json(?:;|$)/i.test(request.headers['content-type'] || '')) {
      throw new CheckoutError(415, 'Expected a JSON request.');
    }
    const data = decode(await readBody(request));
    if (data.action === 'start') {
      const lines = quote(data.items);
      const amount = lines.reduce((total, line) => total + line.unitAmount * line.quantity, 0);
      const order = await razorpay(config, 'orders', {
        amount, currency,
        receipt: 'dd_test_' + randomUUID().replaceAll('-', '').slice(0, 30),
        notes: { storefront: 'dazzling-darlings', purpose: 'test checkout' }
      });
      if (!orderPattern.test(order.id || '') || order.amount !== amount || order.currency !== currency) {
        throw new CheckoutError(502, 'Razorpay returned an unexpected order.');
      }
      return respond(response, 200, {
        key: config.key, orderId: order.id, amount, currency,
        proof: orderProof(config, order.id, amount)
      });
    }
    const { orderId, amount, proof, paymentId, signature } = data;
    if (!['verify', 'status'].includes(data.action) || !orderPattern.test(orderId || '')
      || !Number.isSafeInteger(amount) || !matches(proof, orderProof(config, orderId, amount))) {
      throw new CheckoutError(400, 'Invalid checkout order.');
    }
    if (data.action === 'verify') {
      if (!paymentPattern.test(paymentId || '') || !matches(signature, sign(config.secret, orderId + '|' + paymentId))) {
        throw new CheckoutError(400, 'Payment signature could not be verified.');
      }
      const payment = await razorpay(config, 'payments/' + paymentId);
      const captured = confirmedPayment(payment, orderId, amount);
      return respond(response, 200, { captured, paymentId: captured ? paymentId : null });
    }
    const { items } = await razorpay(config, 'orders/' + orderId + '/payments');
    const captured = items.find(payment => confirmedPayment(payment, orderId, amount));
    return respond(response, 200, { captured: Boolean(captured), paymentId: captured?.id ?? null });
  } catch (error) {
    return respond(response, error.status || 502, { error: error.status ? error.message : 'Checkout is temporarily unavailable.' });
  }
}

export async function webhook(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return respond(response, 405, { error: 'Method not allowed.' });
  }
  const secret = process.env.RAZORPAY_TEST_WEBHOOK_SECRET;
  if (!merchant() || !secret) return respond(response, 503, { error: 'Webhook is unavailable.' });
  try {
    const raw = await readBody(request);
    if (!matches(request.headers['x-razorpay-signature'], sign(secret, raw))) {
      throw new CheckoutError(401, 'Invalid webhook signature.');
    }
    const event = decode(raw);
    // In this test environment the Razorpay order is the payment ledger. Replays have no side effects.
    return respond(response, 200, { received: true, event: event.event });
  } catch (error) {
    return respond(response, error.status || 400, { error: 'Webhook could not be validated.' });
  }
}
