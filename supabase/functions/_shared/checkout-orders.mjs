import process from 'node:process';

const fulfillmentFields = 'id,delivery,items,currency,subtotal_paise,shipping_paise,amount_paise,paid_at,razorpay_order_id,razorpay_payment_id,shiprocket_order_id,shiprocket_shipment_id';

const orderFields = 'id,mode,request_hash,currency,subtotal_paise,shipping_paise,amount_paise,razorpay_order_id,razorpay_payment_id';

export function ordersDatabase() {
  const { SUPABASE_URL: url, SUPABASE_SECRET_KEYS = '{}', CHECKOUT_DB_SECRET_KEY } = process.env;
  const key = CHECKOUT_DB_SECRET_KEY ?? JSON.parse(SUPABASE_SECRET_KEYS).default;
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url || '') || !key?.startsWith('sb_secret_')) return null;
  const resource = new URL('/rest/v1/checkout_orders', url);

  async function query(method, filters, body, ignoreDuplicates = false, fields = orderFields) {
    const endpoint = new URL(resource);
    endpoint.search = new URLSearchParams({ select: fields, ...filters });
    const result = await fetch(endpoint, {
      method,
      headers: {
        apikey: key,
        'Content-Type': 'application/json',
        Prefer: ignoreDuplicates ? 'resolution=ignore-duplicates,return=representation' : 'return=representation'
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(8_000)
    });
    if (!result.ok) throw new Error('Order database request failed.');
    const rows = await result.json();
    return rows[0] ?? null;
  }

  function findAttempt(mode, hash) {
    return query('GET', { mode: 'eq.' + mode, attempt_hash: 'eq.' + hash });
  }
  function findPaymentOrder(mode, providerOrder) {
    return query('GET', { mode: 'eq.' + mode, razorpay_order_id: 'eq.' + providerOrder });
  }
  function findById(id) {
    return query('GET', { id: 'eq.' + id });
  }

  return {
    async ping() {
      const endpoint = new URL(resource);
      endpoint.search = new URLSearchParams({ select: 'id', limit: '1' });
      const result = await fetch(endpoint, {
        method: 'GET',
        headers: { apikey: key },
        signal: AbortSignal.timeout(8_000)
      });
      if (!result.ok) throw new Error('Order database ping failed.');
      return true;
    },
    async findProducts(slugs) {
      if (!slugs.length) return [];
      const endpoint = new URL('/rest/v1/products', url);
      endpoint.search = new URLSearchParams({
        select: 'slug,sku,name,price,in_stock',
        slug: 'in.(' + slugs.map(s => '"' + s.replaceAll('"', '') + '"').join(',') + ')'
      });
      const result = await fetch(endpoint, {
        method: 'GET',
        headers: { apikey: key },
        signal: AbortSignal.timeout(8_000)
      });
      if (!result.ok) throw new Error('Product catalog lookup failed.');
      return result.json();
    },
    findAttempt,
    findPaymentOrder,
    findFulfillable(id) {
      return query('GET', { id: 'eq.' + id, mode: 'eq.live', paid_at: 'not.is.null' }, undefined, false, fulfillmentFields);
    },
    saveShipment(id, orderId, shipmentId) {
      return query('PATCH', { id: 'eq.' + id, mode: 'eq.live', paid_at: 'not.is.null', shiprocket_order_id: 'is.null' }, {
        shiprocket_order_id: orderId,
        shiprocket_shipment_id: shipmentId
      }, false, fulfillmentFields);
    },
    async reserve(row) {
      return await query('POST', { on_conflict: 'mode,attempt_hash' }, row, true)
        ?? await findAttempt(row.mode, row.attempt_hash);
    },
    async bind(order, providerOrder) {
      return await query('PATCH', { id: 'eq.' + order.id, razorpay_order_id: 'is.null' }, {
        razorpay_order_id: providerOrder
      }) ?? await findById(order.id);
    },
    async recordPayment(order, paymentId) {
      const saved = await query('PATCH', { id: 'eq.' + order.id, razorpay_payment_id: 'is.null' }, {
        razorpay_payment_id: paymentId,
        paid_at: new Date().toISOString()
      }) ?? await findById(order.id);
      if (saved?.razorpay_payment_id !== paymentId) throw new Error('Payment could not be attached to the order.');
      return saved;
    }
  };
}
