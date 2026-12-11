import { createHash, timingSafeEqual } from 'node:crypto';
import process from 'node:process';
import { ordersDatabase } from './checkout-orders.mjs';
import { confirmShippablePayment, readBody, respond } from './razorpay.mjs';

const base = 'https://apiv2.shiprocket.in/v1/external/';
const orderIdPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
let session;

function validCredential(actual, expected) {
  if (!actual || actual.length > 256) return false;
  const digest = value => createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(actual), digest(expected));
}

async function shiprocket(path, body, token) {
  const response = await fetch(base + path, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(10_000)
  });
  if (response.status === 401) session = undefined;
  if (!response.ok) throw new Error('Shiprocket request failed.');
  return response.json();
}

async function getToken(email, password) {
  if (session?.expires > Date.now()) return session.token;
  const { token } = await shiprocket('auth/login', { email, password });
  if (typeof token !== 'string' || !token) throw new Error('Shiprocket returned no token.');
  session = { token, expires: Date.now() + 25 * 60_000 };
  return token;
}

function packageDetails(input) {
  const parcel = { length: input?.length, breadth: input?.breadth, height: input?.height, weight: input?.weight };
  return Object.values(parcel).every(value => typeof value === 'number' && Number.isFinite(value) && value > 0)
    ? parcel : null;
}

function references(orderId, shipmentId) {
  const order = Number(orderId);
  const shipment = Number(shipmentId);
  if (![order, shipment].every(value => Number.isSafeInteger(value) && value > 0)) {
    throw new Error('Shiprocket returned no shipment reference.');
  }
  return [order, shipment];
}

async function createShipment(order, parcel, pickup, token) {
  const address = order.delivery;
  const merchantReference = 'DD-' + order.id.replaceAll('-', '');
  const existing = async () => {
    const { data } = await shiprocket('orders?' + new URLSearchParams({ search: merchantReference }), undefined, token);
    const record = data?.find(entry => String(entry.channel_order_id) === merchantReference);
    return record ? references(record.id, record.shipments?.[0]?.id) : null;
  };
  const known = await existing();
  if (known) return known;
  const options = {
    order_id: merchantReference, order_date: order.paid_at.slice(0, 16).replace('T', ' '),
    pickup_location: pickup,
    billing_customer_name: address.firstName, billing_last_name: address.lastName,
    billing_address: address.address, billing_address_2: address.address2,
    billing_city: address.city, billing_state: address.state, billing_pincode: address.pin,
    billing_country: address.country, billing_email: address.email, billing_phone: address.phone,
    shipping_is_billing: true,
    order_items: order.items.map(line => ({
      name: line.name, sku: line.sku, units: line.quantity, selling_price: line.unitAmount / 100
    })),
    payment_method: 'Prepaid', sub_total: order.subtotal_paise / 100,
    shipping_charges: order.shipping_paise / 100, ...parcel
  };
  try {
    const result = await shiprocket('orders/create/adhoc', options, token);
    return references(result.order_id, result.shipment_id);
  } catch (error) {
    const recovered = await existing();
    if (recovered) return recovered;
    throw error;
  }
}

export async function fulfill(request) {
  if (request.method !== 'POST') return respond(405, { error: 'Method not allowed.' }, { Allow: 'POST' });
  const { SHIPROCKET_API_EMAIL: email, SHIPROCKET_API_PASSWORD: password, SHIPROCKET_PICKUP_LOCATION: pickup,
    SHIPROCKET_FULFILLMENT_TOKEN: access, SUPABASE_SERVICE_ROLE_KEY: serviceKey } = process.env;
  const authorization = request.headers.get('authorization');
  const operator = access && access.length >= 32
    && (validCredential(request.headers.get('x-fulfillment-token'), access) || validCredential(authorization, 'Bearer ' + access));
  const service = Boolean(serviceKey && validCredential(authorization, 'Bearer ' + serviceKey));
  if (!operator && !service) {
    return respond(401, { error: 'Unauthorized.' });
  }
  let input;
  try {
    input = JSON.parse(await readBody(request));
  } catch {
    return respond(400, { error: 'Invalid fulfillment request.' });
  }
  if (input?.action === 'check-connection') {
    if (!email || !password) return respond(503, { error: 'Shiprocket API credentials are missing.' });
    try {
      await getToken(email, password);
      return respond(200, { connected: true, pickupConfigured: Boolean(pickup) });
    } catch {
      return respond(502, { error: 'Shiprocket rejected the connection or did not respond.' });
    }
  }
  if (!operator) return respond(401, { error: 'Fulfillment authorization is required.' });
  const db = ordersDatabase();
  if (!db || !email || !password || !pickup || process.env.SHIPROCKET_ENABLED !== '1' || process.env.CHECKOUT_MODE !== 'live') {
    return respond(503, { error: 'Shiprocket fulfillment is unavailable.' });
  }
  if (!orderIdPattern.test(input?.orderId || '')) return respond(400, { error: 'Invalid order reference.' });
  try {
    let order = await db.findFulfillable(input.orderId);
    if (!order) return respond(404, { error: 'Paid live order not found.' });
    if (!order.shiprocket_order_id) {
      const parcel = packageDetails(input.package);
      if (!parcel) return respond(400, { error: 'Enter the packed dimensions in cm and weight in kg.' });
      if (!await confirmShippablePayment(order)) return respond(409, { error: 'Payment is unavailable for fulfillment.' });
      const [providerOrder, shipment] = await createShipment(order, parcel, pickup, await getToken(email, password));
      order = await db.saveShipment(order.id, providerOrder, shipment) ?? await db.findFulfillable(order.id);
      if (Number(order?.shiprocket_order_id) !== providerOrder || Number(order?.shiprocket_shipment_id) !== shipment) {
        throw new Error('Shipment could not be attached to the order.');
      }
    }
    return respond(200, { orderId: order.id, shiprocketOrderId: order.shiprocket_order_id, shipmentId: order.shiprocket_shipment_id });
  } catch {
    return respond(502, { error: 'Shiprocket fulfillment could not be completed. Check the Shiprocket order before retrying.' });
  }
}
