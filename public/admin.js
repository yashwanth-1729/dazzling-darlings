import { DEFAULT_SITE_CONTENT, mergeSiteContent, renderSiteEditorPage, renderBlogModal } from './admin-site-editor.js';

const CATEGORIES = [
  ['earrings', 'Earrings'],
  ['necklaces', 'Necklaces'],
  ['rings', 'Rings'],
  ['bracelets', 'Bracelets & Cuffs'],
  ['handchains', 'Handchains'],
  ['anklets', 'Anklets'],
  ['charms', 'Charms'],
  ['storage-boxes', 'Dreamy Jewellery Storage Boxes'],
  ['premium-edit', 'Premium Edit']
];

const COLLECTIONS = [
  ['new-arrivals', 'New Arrivals'],
  ['minimal-wear', 'Minimal Wear'],
  ['workplace-wear', 'Workplace Wear'],
  ['trending-right-now', 'Trending Right Now'],
  ['bestsellers', 'Bestsellers']
];

const CATEGORY_MAP = new Map(CATEGORIES);
const TOKEN_KEY = 'dd-admin-token';
const MARGIN_KEY = 'dd-admin-margin';

// India geographic bounding box for SVG projection (lon 68..97.5, lat 6.5..37)
const INDIA_PATH =
  'M192,26 L210,32 L226,42 L238,56 L232,74 L248,92 L262,102 L274,116 L284,126 L310,136 L340,148 L366,154 L388,144 L408,132 L430,136 L448,150 L438,168 L420,174 L416,192 L404,204 L394,196 L382,190 L376,204 L366,202 L354,218 L342,238 L328,256 L306,274 L288,292 L268,314 L254,340 L246,368 L234,398 L216,426 L202,448 L188,444 L176,422 L166,396 L156,368 L148,342 L138,312 L130,286 L124,258 L114,244 L94,242 L76,226 L78,210 L96,206 L86,192 L98,176 L116,164 L126,144 L142,126 L150,104 L164,86 L172,66 L178,44 Z';

// Accurate lat/lon anchors for Indian states and major cities
const GEO_ANCHORS = {
  dehradun: [30.3165, 78.0322], uttarakhand: [30.0668, 79.0193],
  delhi: [28.6139, 77.2090], 'new delhi': [28.6139, 77.2090], noida: [28.5355, 77.3910], gurugram: [28.4595, 77.0266], gurgaon: [28.4595, 77.0266],
  mumbai: [19.0760, 72.8777], pune: [18.5204, 73.8567], nagpur: [21.1458, 79.0882], maharashtra: [19.7515, 75.7139],
  bengaluru: [12.9716, 77.5946], bangalore: [12.9716, 77.5946], mysuru: [12.2958, 76.6394], karnataka: [15.3173, 75.7139],
  hyderabad: [17.3850, 78.4867], telangana: [18.1124, 79.0193],
  nellore: [14.4426, 79.9865], vijayawada: [16.5062, 80.6480], visakhapatnam: [17.6868, 83.2185], 'andhra pradesh': [15.9129, 79.7400],
  chennai: [13.0827, 80.2707], coimbatore: [11.0168, 76.9558], 'tamil nadu': [11.1271, 78.6569],
  kolkata: [22.5726, 88.3639], 'west bengal': [22.9868, 87.8550],
  jaipur: [26.9124, 75.7873], udaipur: [24.5854, 73.7125], rajasthan: [27.0238, 74.2179],
  ahmedabad: [23.0225, 72.5714], surat: [21.1702, 72.8311], gujarat: [22.2587, 71.1924],
  lucknow: [26.8467, 80.9462], kanpur: [26.4499, 80.3319], varanasi: [25.3176, 82.9739], 'uttar pradesh': [26.8467, 80.9462],
  chandigarh: [30.7333, 76.7794], ludhiana: [30.9010, 75.8573], amritsar: [31.6340, 74.8723], punjab: [31.1471, 75.3412],
  haryana: [29.0588, 76.0856], 'himachal pradesh': [31.1048, 77.1734], shimla: [31.1048, 77.1734],
  srinagar: [34.0837, 74.7973], jammu: [32.7266, 74.8570], 'jammu and kashmir': [33.7782, 76.5762], ladakh: [34.1526, 77.5771],
  indore: [22.7196, 75.8577], bhopal: [23.2599, 77.4126], 'madhya pradesh': [22.9734, 78.6569],
  patna: [25.5941, 85.1376], bihar: [25.0961, 85.3131], ranchi: [23.3441, 85.3096], jharkhand: [23.6102, 85.2799],
  bhubaneswar: [20.2961, 85.8245], odisha: [20.9517, 85.0985], raipur: [21.2514, 81.6296], chhattisgarh: [21.2787, 81.8661],
  kochi: [9.9312, 76.2673], thiruvananthapuram: [8.5241, 76.9366], kerala: [10.8505, 76.2711],
  goa: [15.2993, 74.1240], panaji: [15.4909, 73.8278],
  guwahati: [26.1445, 91.7362], assam: [26.2006, 92.9376], shillong: [25.5788, 91.8933], meghalaya: [25.4670, 91.3662],
  sikkim: [27.5330, 88.5122], tripura: [23.9408, 91.9882], manipur: [24.6637, 93.9063], mizoram: [23.1645, 92.9376], nagaland: [26.1584, 94.5624], 'arunachal pradesh': [28.2180, 94.7278]
};

const PIN_PREFIX_COORDS = {
  '11': [28.61, 77.21], '12': [28.46, 77.03], '13': [29.70, 76.98], '14': [30.90, 75.86],
  '15': [30.21, 74.94], '16': [30.73, 76.78], '17': [31.10, 77.17], '18': [32.73, 74.86],
  '19': [34.08, 74.80], '20': [28.54, 77.39], '21': [25.43, 81.85], '22': [26.85, 80.95],
  '23': [25.32, 82.97], '24': [30.32, 78.03], '25': [29.00, 77.70], '26': [29.22, 79.51],
  '27': [26.76, 83.37], '28': [27.18, 78.01], '30': [26.91, 75.79], '31': [24.59, 73.71],
  '32': [25.18, 75.86], '33': [27.61, 75.14], '34': [26.24, 73.02], '36': [22.30, 70.80],
  '37': [23.24, 69.67], '38': [23.02, 72.57], '39': [21.17, 72.83], '40': [19.08, 72.88],
  '41': [18.52, 73.86], '42': [19.99, 73.79], '43': [19.88, 75.34], '44': [21.15, 79.09],
  '45': [22.72, 75.86], '46': [23.26, 77.41], '47': [26.22, 78.18], '48': [23.18, 79.99],
  '49': [21.25, 81.63], '50': [17.39, 78.49], '51': [14.68, 77.60], '52': [14.44, 79.99],
  '53': [17.69, 83.22], '56': [12.97, 77.59], '57': [12.91, 74.86], '58': [15.36, 75.12],
  '59': [15.85, 74.50], '60': [13.08, 80.27], '61': [10.79, 79.14], '62': [9.93, 78.12],
  '63': [11.66, 78.15], '64': [11.02, 76.96], '67': [11.26, 75.78], '68': [9.93, 76.27],
  '69': [8.52, 76.94], '70': [22.57, 88.36], '71': [23.23, 87.86], '72': [22.42, 87.32],
  '73': [26.72, 88.43], '74': [22.89, 88.43], '75': [20.30, 85.82], '76': [19.31, 84.79],
  '77': [22.25, 84.85], '78': [26.14, 91.74], '79': [25.58, 91.89], '80': [25.59, 85.14],
  '81': [25.24, 86.98], '82': [24.80, 85.00], '83': [23.34, 85.31], '84': [26.12, 85.39],
  '85': [25.78, 87.48]
};

function projectIndia(lat, lon) {
  const x = 68 + ((lon - 68) / (97.5 - 68)) * 380;
  const y = 26 + ((37.2 - lat) / (37.2 - 6.8)) * 424;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

function locateDelivery(delivery) {
  const city = String(delivery?.city || '').trim();
  const state = String(delivery?.state || '').trim();
  const pin = String(delivery?.pin || '').trim();
  const coords =
    GEO_ANCHORS[city.toLowerCase()] ||
    GEO_ANCHORS[state.toLowerCase()] ||
    PIN_PREFIX_COORDS[pin.slice(0, 2)] ||
    [22.5, 78.9];
  const label = city && state ? `${city}, ${state}` : (city || state || (pin ? `PIN ${pin}` : 'India'));
  return { label, city: city || label, state, coords, point: projectIndia(coords[0], coords[1]) };
}

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function inr(amount) {
  return '₹' + Math.round(Number(amount || 0)).toLocaleString('en-IN');
}

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    + ' · ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

const app = document.querySelector('#admin-app');
const toastEl = document.querySelector('#admin-toast');
let toastTimer;

function notify(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 3400);
}

let apiBasePromise;
async function getAdminEndpoint() {
  if (!apiBasePromise) {
    apiBasePromise = fetch('/runtime.json')
      .then(r => r.json())
      .then(cfg => {
        if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(cfg.checkoutOrigin || '')) {
          throw new Error('Supabase URL is not configured in runtime.json.');
        }
        return cfg.checkoutOrigin + '/functions/v1/admin-api';
      });
  }
  return apiBasePromise;
}

const state = {
  token: sessionStorage.getItem(TOKEN_KEY) || '',
  username: 'admin',
  page: currentPage(),
  loading: false,
  loginError: '',
  modeFilter: 'all', // 'live' or 'all'
  marginPct: Number(localStorage.getItem(MARGIN_KEY) || 55),
  ordersSubTab: 'orders',
  orderSearch: '',
  orderStatusFilter: 'all',
  productSearch: '',
  productCategory: 'all',
  productStock: 'all',
  dashboard: null,
  products: null,
  siteDraft: null,
  contentSubTab: 'slides',
  savingSection: '',
  modal: null // { type: 'product' | 'shiprocket' | 'delete-product' | 'blog', ... }
};

function currentPage() {
  const p = location.pathname.replace(/\/+$/, '');
  if (p === '/admin/products') return 'products';
  if (p === '/admin/orders') return 'orders';
  if (p === '/admin/content') return 'content';
  return 'overview';
}

function navigate(path) {
  if (location.pathname !== path) history.pushState({}, '', path);
  state.page = currentPage();
  render();
  if (state.page === 'products' && !state.products) void loadProducts();
  if (state.page === 'content' && !state.siteDraft) void loadSiteContent();
  if ((state.page === 'overview' || state.page === 'orders') && !state.dashboard) void loadDashboard();
}

async function adminFetch(pathOrBody, isPost = false) {
  const endpoint = await getAdminEndpoint();
  const headers = { 'Content-Type': 'application/json' };
  if (state.token) headers.Authorization = 'Bearer ' + state.token;
  const res = await fetch(isPost ? endpoint : endpoint + pathOrBody, {
    method: isPost ? 'POST' : 'GET',
    headers,
    body: isPost ? JSON.stringify(pathOrBody) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && pathOrBody?.action !== 'login') {
    logout('Session expired. Please sign in again.');
    throw new Error('Session expired.');
  }
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

function logout(message = '') {
  state.token = '';
  state.dashboard = null;
  state.products = null;
  state.siteDraft = null;
  state.modal = null;
  sessionStorage.removeItem(TOKEN_KEY);
  state.loginError = message;
  render();
}

async function loadDashboard() {
  state.loading = true;
  render();
  try {
    state.dashboard = await adminFetch('?resource=dashboard');
    if (state.dashboard.username) state.username = state.dashboard.username;
  } catch (err) {
    if (state.token) notify(err.message);
  } finally {
    state.loading = false;
    render();
  }
}

async function loadProducts() {
  state.loading = true;
  render();
  try {
    const res = await adminFetch('?resource=products');
    state.products = res.products || [];
  } catch (err) {
    if (state.token) notify(err.message);
  } finally {
    state.loading = false;
    render();
  }
}

async function loadSiteContent() {
  state.loading = true;
  render();
  try {
    const res = await adminFetch('?resource=site-content');
    state.siteDraft = mergeSiteContent(res.content || {});
  } catch (err) {
    state.siteDraft = mergeSiteContent({});
    if (state.token) notify(err.message);
  } finally {
    state.loading = false;
    render();
  }
}

async function saveSiteSection(key) {
  if (!state.siteDraft) return;
  state.savingSection = key;
  render();
  try {
    const data = state.siteDraft[key];
    await adminFetch({ action: 'save-site-content', key, data }, true);
    notify('Saved! Your changes are live on dazzlingdarlingss.com.');
  } catch (err) {
    notify(err.message);
  } finally {
    state.savingSection = '';
    render();
  }
}

function renderLogin() {
  app.innerHTML = `<main class="login-shell">
    <section class="login-card">
      <div class="login-brand">
        <span class="wordmark-title">Dazzling Darlings</span>
        <p class="eyebrow">Atelier Admin Portal</p>
        <p>Sign in to manage orders, revenue analytics, and your jewellery catalogue.</p>
      </div>
      ${state.loginError ? `<p class="form-error">${esc(state.loginError)}</p>` : ''}
      <form id="login-form">
        <div class="field">
          <label for="admin-user">Username</label>
          <input id="admin-user" class="input" name="username" autocomplete="username" required placeholder="admin" autofocus>
        </div>
        <div class="field">
          <label for="admin-pass">Password</label>
          <input id="admin-pass" class="input" name="password" type="password" autocomplete="current-password" required placeholder="Enter admin password">
        </div>
        <button class="btn btn-primary" type="submit" style="width:100%;margin-top:6px;">Sign in to Admin</button>
      </form>
      <p style="margin:22px 0 0;text-align:center;font-size:13px;color:var(--muted);">
        <a href="/" style="text-decoration:underline;text-underline-offset:4px;">Return to storefront</a>
      </p>
    </section>
  </main>`;
}

function renderShell(contentHtml) {
  return `<div class="admin-shell">
    <header class="topbar">
      <div class="topbar-upper">
        <a class="brand-lockup" href="/admin" data-nav="/admin">
          <strong>Dazzling Darlings</strong>
          <span>Atelier Admin · Live Operations</span>
        </a>
        <div class="topbar-actions">
          <button type="button" class="btn btn-sm" id="btn-refresh" aria-label="Refresh data"><span class="hide-xs">Refresh Data</span><span class="show-xs">Refresh</span></button>
          <a class="btn btn-sm" href="/" target="_blank" rel="noopener"><span class="hide-xs">View Storefront ↗</span><span class="show-xs">Store ↗</span></a>
          <button type="button" class="btn btn-sm btn-black" id="btn-logout">Sign out</button>
        </div>
      </div>
      <nav class="topbar-nav" aria-label="Admin sections">
        <div class="nav-tabs">
          <a class="nav-tab ${state.page === 'overview' ? 'is-active' : ''}" href="/admin" data-nav="/admin">Overview &amp; Analytics</a>
          <a class="nav-tab ${state.page === 'orders' ? 'is-active' : ''}" href="/admin/orders" data-nav="/admin/orders">Purchases &amp; Customers</a>
          <a class="nav-tab ${state.page === 'products' ? 'is-active' : ''}" href="/admin/products" data-nav="/admin/products">Product Manager</a>
          <a class="nav-tab ${state.page === 'content' ? 'is-active' : ''}" href="/admin/content" data-nav="/admin/content">Site Editor</a>
        </div>
      </nav>
    </header>
    <main class="admin-main">${contentHtml}</main>
    <nav class="mobile-bottom-nav" aria-label="Mobile admin navigation">
      <a class="mobile-nav-item ${state.page === 'overview' ? 'is-active' : ''}" href="/admin" data-nav="/admin">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V9m6 10V5m6 14v-7m4 7H2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/></svg>
        <span>Overview</span>
      </a>
      <a class="mobile-nav-item ${state.page === 'orders' ? 'is-active' : ''}" href="/admin/orders" data-nav="/admin/orders">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7Zm3 0V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
        <span>Orders</span>
      </a>
      <a class="mobile-nav-item ${state.page === 'products' ? 'is-active' : ''}" href="/admin/products" data-nav="/admin/products">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>
        <span>Products</span>
      </a>
      <a class="mobile-nav-item ${state.page === 'content' ? 'is-active' : ''}" href="/admin/content" data-nav="/admin/content">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l10.5-10.5-4-4L4 16v4Zm9.5-13.5 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
        <span>Site</span>
      </a>
    </nav>
  </div>${renderModal()}`;
}

function getFilteredOrders() {
  const all = state.dashboard?.orders || [];
  if (state.modeFilter === 'live') return all.filter(o => o.mode === 'live');
  return all;
}

function renderRevenueChart(paidOrders) {
  // Group last 14 days (or active order dates)
  const buckets = new Map();
  const today = new Date();
  for (let i = 9; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    buckets.set(key, {
      label: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      revenue: 0,
      profit: 0,
      count: 0
    });
  }
  for (const order of paidOrders) {
    const key = (order.paid_at || order.created_at || '').slice(0, 10);
    if (!buckets.has(key)) {
      const d = new Date(key);
      buckets.set(key, {
        label: isNaN(d) ? key : d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
        revenue: 0,
        profit: 0,
        count: 0
      });
    }
    const row = buckets.get(key);
    const rev = (order.amount_paise || 0) / 100;
    const prodRev = (order.subtotal_paise || 0) / 100;
    row.revenue += rev;
    row.profit += prodRev * (state.marginPct / 100);
    row.count += 1;
  }
  const series = [...buckets.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(-10).map(([, v]) => v);
  const maxVal = Math.max(1000, ...series.map(s => s.revenue));
  const W = 680, H = 260, padL = 56, padR = 16, padT = 18, padB = 34;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const step = chartW / series.length;
  const barW = Math.min(34, step * 0.48);

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(frac => {
    const y = padT + chartH * (1 - frac);
    const val = Math.round(maxVal * frac);
    return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(65,31,42,0.1)" />
      <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#746b67">₹${val >= 1000 ? (val / 1000).toFixed(val % 1000 === 0 ? 0 : 1) + 'k' : val}</text>`;
  }).join('');

  const bars = series.map((pt, i) => {
    const cx = padL + step * i + step / 2;
    const h = (pt.revenue / maxVal) * chartH;
    const y = padT + chartH - h;
    return `<g>
      <rect x="${cx - barW / 2}" y="${y}" width="${barW}" height="${Math.max(2, h)}" fill="#641f32" opacity="0.88">
        <title>${pt.label}: Revenue ${inr(pt.revenue)} · Est. Profit ${inr(pt.profit)} (${pt.count} orders)</title>
      </rect>
      <text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#746b67">${esc(pt.label)}</text>
    </g>`;
  }).join('');

  const profitPts = series.map((pt, i) => {
    const cx = padL + step * i + step / 2;
    const py = padT + chartH - (pt.profit / maxVal) * chartH;
    return [cx, py, pt];
  });
  const polyline = profitPts.map(([x, y]) => `${x},${y}`).join(' ');
  const dots = profitPts.map(([x, y, pt]) =>
    `<circle cx="${x}" cy="${y}" r="4.5" fill="#b89a6a" stroke="#ffffff" stroke-width="2"><title>${pt.label} Est. Profit: ${inr(pt.profit)}</title></circle>`
  ).join('');

  return `<div class="chart-wrap">
    <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Revenue and estimated profit trend">
      ${gridLines}
      ${bars}
      <polyline points="${polyline}" fill="none" stroke="#b89a6a" stroke-width="2.5" stroke-linejoin="round" />
      ${dots}
    </svg>
    <div class="chart-legend">
      <span><i class="legend-dot" style="background:#641f32"></i>Gross Revenue (₹)</span>
      <span><i class="legend-dot" style="background:#b89a6a"></i>Estimated Net Profit (${state.marginPct}% margin)</span>
    </div>
  </div>`;
}

function renderCategoryBreakdown(paidOrders) {
  const productBySlug = new Map((state.dashboard?.products || []).map(p => [p.slug, p]));
  const totals = new Map();
  for (const order of paidOrders) {
    for (const item of (order.items || [])) {
      const cat = productBySlug.get(item.slug)?.category || 'other';
      const label = CATEGORY_MAP.get(cat) || 'Other Pieces';
      const entry = totals.get(label) || { revenue: 0, units: 0 };
      entry.revenue += ((item.unitAmount || 0) * (item.quantity || 1)) / 100;
      entry.units += item.quantity || 1;
      totals.set(label, entry);
    }
  }
  const rows = [...totals.entries()].sort((a, b) => b[1].revenue - a[1].revenue);
  if (!rows.length) {
    // Show catalog distribution when zero paid orders exist in current filter
    const counts = new Map();
    for (const p of (state.dashboard?.products || [])) {
      const label = CATEGORY_MAP.get(p.category) || p.category;
      counts.set(label, (counts.get(label) || 0) + 1);
    }
    const catRows = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
    const maxC = Math.max(1, ...catRows.map(([, c]) => c));
    return `<p style="margin:0 0 14px;font-size:13.5px;color:var(--muted);">No paid sales in this filter yet — showing catalogue mix across categories:</p>
      <div class="cat-bars">${catRows.map(([label, c]) => `<div>
        <div class="cat-row-head"><strong>${esc(label)}</strong><span>${c} pieces</span></div>
        <div class="cat-track"><div class="cat-fill" style="width:${Math.round((c / maxC) * 100)}%"></div></div>
      </div>`).join('')}</div>`;
  }
  const maxRev = Math.max(1, ...rows.map(([, v]) => v.revenue));
  return `<div class="cat-bars">${rows.slice(0, 7).map(([label, v]) => `<div>
    <div class="cat-row-head"><strong>${esc(label)}</strong><span>${inr(v.revenue)} · ${v.units} ${v.units === 1 ? 'piece' : 'pieces'}</span></div>
    <div class="cat-track"><div class="cat-fill" style="width:${Math.max(8, Math.round((v.revenue / maxRev) * 100))}%"></div></div>
  </div>`).join('')}</div>`;
}

function renderIndiaMap(paidOrders) {
  const origin = projectIndia(30.3165, 78.0322); // Dehradun pickup hub
  const locMap = new Map();
  for (const order of paidOrders) {
    const loc = locateDelivery(order.delivery);
    const entry = locMap.get(loc.label) || { ...loc, orders: 0, revenue: 0 };
    entry.orders += 1;
    entry.revenue += (order.amount_paise || 0) / 100;
    locMap.set(loc.label, entry);
  }
  const locations = [...locMap.values()].sort((a, b) => b.revenue - a.revenue);
  const maxRev = Math.max(1, ...locations.map(l => l.revenue));

  // Reference cities so the map looks rich and readable even on day 1
  const refCities = [
    ['Delhi', 28.61, 77.21, 'end'], ['Mumbai', 19.08, 72.88, 'end'], ['Bengaluru', 12.97, 77.59, 'end'],
    ['Hyderabad', 17.39, 78.49, 'start'], ['Kolkata', 22.57, 88.36, 'start'], ['Chennai', 13.08, 80.27, 'start'],
    ['Jaipur', 26.91, 75.79, 'end'], ['Guwahati', 26.14, 91.74, 'start']
  ].map(([name, lat, lon, anchor]) => {
    const [x, y] = projectIndia(lat, lon);
    const dx = anchor === 'end' ? -6 : 6;
    return `<g opacity="0.58"><circle cx="${x}" cy="${y}" r="2.5" fill="#746b67" /><text x="${x + dx}" y="${y + 3}" text-anchor="${anchor}" font-size="9.5" fill="#746b67">${name}</text></g>`;
  }).join('');

  const originHasHotspot = locations.some(l => Math.hypot(l.point[0] - origin[0], l.point[1] - origin[1]) < 12);

  const arcs = locations.map(loc => {
    const [x1, y1] = origin;
    const [x2, y2] = loc.point;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    if (dist < 6) return '';
    const mx = (x1 + x2) / 2 + (y1 - y2) * 0.16;
    const my = (y1 + y2) / 2 - Math.min(48, dist * 0.22);
    return `<path class="map-arc" d="M${x1},${y1} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2},${y2}" />`;
  }).join('');

  const hotspots = locations.map((loc, idx) => {
    const [x, y] = loc.point;
    const scale = 0.7 + (loc.revenue / maxRev) * 0.9;
    const r = Math.round((6 + scale * 4) * 10) / 10;
    const isHub = Math.hypot(x - origin[0], y - origin[1]) < 12;
    const labelText = isHub ? `${loc.city} Hub (${loc.orders})` : `${loc.city} (${loc.orders})`;
    return `<g class="map-hotspot" data-loc-idx="${idx}">
      <circle class="map-pulse-outer" cx="${x}" cy="${y}" r="${r * 1.45}" />
      <circle class="map-pulse" cx="${x}" cy="${y}" r="${r * 1.15}" />
      <circle class="map-dot" cx="${x}" cy="${y}" r="${r}" />
      <text class="map-label" x="${x + r + 6}" y="${y + 4}">${esc(labelText)}</text>
    </g>`;
  }).join('');

  const leaderboard = locations.length
    ? locations.slice(0, 8).map((loc, idx) => `<div class="location-row">
        <div>
          <strong>#${idx + 1} · ${esc(loc.label)}</strong>
          <small>${loc.orders} ${loc.orders === 1 ? 'paid order' : 'paid orders'} · ${Math.round((loc.revenue / Math.max(1, locations.reduce((s, x) => s + x.revenue, 0))) * 100)}% of revenue</small>
        </div>
        <div class="location-metric">
          <strong>${inr(loc.revenue)}</strong>
        </div>
      </div>`).join('')
    : `<div class="empty-state">No paid orders in this filter yet.<br>Switch to <strong>All Orders (incl. Test)</strong> to preview live map animations, or place your first order.</div>`;

  return `<div class="map-section">
    <div class="india-map-box" id="india-map-box">
      <div class="map-tooltip" id="map-tooltip"></div>
      <svg class="india-map-svg" viewBox="45 10 435 460" role="img" aria-label="Animated India high-purchase locations map">
        ${[80, 160, 240, 320, 400].map(y => `<line class="map-grid-line" x1="45" y1="${y}" x2="475" y2="${y}" />`).join('')}
        ${[120, 200, 280, 360, 440].map(x => `<line class="map-grid-line" x1="${x}" y1="10" x2="${x}" y2="465" />`).join('')}
        <path class="map-land" d="${INDIA_PATH}" />
        ${refCities}
        ${arcs}
        ${originHasHotspot ? '' : `<g>
          <circle class="map-origin-dot" cx="${origin[0]}" cy="${origin[1]}" r="5.5" />
          <text class="map-label" x="${origin[0] + 9}" y="${origin[1] - 7}">Dehradun Hub</text>
        </g>`}
        ${hotspots}
      </svg>
    </div>
    <div>
      <p class="eyebrow" style="margin-bottom:12px;">Top Purchasing Locations</p>
      <div class="location-list">${leaderboard}</div>
    </div>
  </div>`;
}

function renderOverviewPage() {
  if (!state.dashboard) {
    return `<div class="empty-state">Loading analytics from Supabase…</div>`;
  }
  const orders = getFilteredOrders();
  const paidOrders = orders.filter(o => o.paid_at);
  const grossRevenue = paidOrders.reduce((s, o) => s + (o.amount_paise || 0), 0) / 100;
  const productRevenue = paidOrders.reduce((s, o) => s + (o.subtotal_paise || 0), 0) / 100;
  const shippingCollected = paidOrders.reduce((s, o) => s + (o.shipping_paise || 0), 0) / 100;
  const estProfit = productRevenue * (state.marginPct / 100);
  const avgOrder = paidOrders.length ? grossRevenue / paidOrders.length : 0;
  const totalProducts = state.dashboard.products?.length || 0;
  const inStockCount = (state.dashboard.products || []).filter(p => p.in_stock).length;

  return `<div class="page-header">
    <div>
      <p class="eyebrow">Atelier Performance</p>
      <h1>Revenue &amp; Purchasing Overview</h1>
      <p class="sub">Real-time orders, estimated profits, and high-purchasing locations across India.</p>
    </div>
    <div class="header-controls">
      <div class="segmented" role="group" aria-label="Order mode filter">
        <button type="button" data-mode="live" class="${state.modeFilter === 'live' ? 'is-active' : ''}">Live Only</button>
        <button type="button" data-mode="all" class="${state.modeFilter === 'all' ? 'is-active' : ''}">All (incl. Test)</button>
      </div>
      <label class="margin-box" title="Adjust your average product profit margin to calculate net profit">
        <span>Margin</span>
        <input id="margin-slider" type="range" min="15" max="85" step="5" value="${state.marginPct}">
        <strong>${state.marginPct}%</strong>
      </label>
    </div>
  </div>

  <section class="kpi-grid">
    <div class="card kpi-card is-highlight">
      <div class="kpi-label">Gross Revenue</div>
      <div class="kpi-value accent">${inr(grossRevenue)}</div>
      <div class="kpi-sub">${inr(productRevenue)} items · ${inr(shippingCollected)} delivery</div>
    </div>
    <div class="card kpi-card is-highlight">
      <div class="kpi-label">Estimated Net Profit</div>
      <div class="kpi-value">${inr(estProfit)}</div>
      <div class="kpi-sub">At ${state.marginPct}% product margin (excl. shipping)</div>
    </div>
    <div class="card kpi-card">
      <div class="kpi-label">Paid Orders</div>
      <div class="kpi-value">${paidOrders.length}</div>
      <div class="kpi-sub">Avg order ${inr(avgOrder)} · ${orders.length - paidOrders.length} pending</div>
    </div>
    <div class="card kpi-card">
      <div class="kpi-label">Catalogue Stock</div>
      <div class="kpi-value">${inStockCount} <span style="font-size:20px;font-weight:500;color:var(--muted)">/ ${totalProducts}</span></div>
      <div class="kpi-sub">${totalProducts - inStockCount} sold out · <a href="/admin/products" data-nav="/admin/products" style="color:var(--wine);text-decoration:underline">Manage →</a></div>
    </div>
  </section>

  <section class="analytics-grid">
    <div class="card">
      <div class="card-head">
        <h2>Revenue &amp; Profit Trend</h2>
        <span>Last 10 active days</span>
      </div>
      ${renderRevenueChart(paidOrders)}
    </div>
    <div class="card">
      <div class="card-head">
        <h2>Category Breakdown</h2>
        <span>By revenue &amp; units</span>
      </div>
      ${renderCategoryBreakdown(paidOrders)}
    </div>
  </section>

  <section class="card">
    <div class="card-head">
      <h2>High-Purchasing Locations across India</h2>
      <span>Animated shipping arcs from Dehradun hub · hover or tap hotspots for totals</span>
    </div>
    ${renderIndiaMap(paidOrders)}
  </section>`;
}

function renderOrdersPage() {
  if (!state.dashboard) return `<div class="empty-state">Loading purchases from Supabase…</div>`;
  const orders = getFilteredOrders();
  const reviews = state.dashboard.reviews || [];
  const messages = state.dashboard.messages || [];
  const subscribers = state.dashboard.subscribers || [];

  let bodyHtml = '';
  if (state.ordersSubTab === 'orders') {
    const q = state.orderSearch.trim().toLowerCase();
    const filtered = orders.filter(o => {
      if (state.orderStatusFilter === 'paid' && !o.paid_at) return false;
      if (state.orderStatusFilter === 'pending' && o.paid_at) return false;
      if (!q) return true;
      const hay = [
        o.id, o.razorpay_order_id, o.razorpay_payment_id,
        o.delivery?.firstName, o.delivery?.lastName, o.delivery?.email,
        o.delivery?.phone, o.delivery?.city, o.delivery?.state, o.delivery?.pin,
        ...(o.items || []).map(i => i.name)
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });
    bodyHtml = `<div class="toolbar">
      <input class="input" id="order-search" placeholder="Search customer name, phone, city, PIN, item…" value="${esc(state.orderSearch)}">
      <select class="select" id="order-status-filter">
        <option value="all" ${state.orderStatusFilter === 'all' ? 'selected' : ''}>All payment statuses</option>
        <option value="paid" ${state.orderStatusFilter === 'paid' ? 'selected' : ''}>Paid only</option>
        <option value="pending" ${state.orderStatusFilter === 'pending' ? 'selected' : ''}>Pending / Abandoned</option>
      </select>
      <div class="segmented">
        <button type="button" data-mode="live" class="${state.modeFilter === 'live' ? 'is-active' : ''}">Live Only</button>
        <button type="button" data-mode="all" class="${state.modeFilter === 'all' ? 'is-active' : ''}">All (incl. Test)</button>
      </div>
    </div>
    <div class="table-wrap responsive-cards orders-table-wrap">
      <table class="responsive-table orders-table">
        <thead>
          <tr>
            <th>Customer &amp; Contact</th>
            <th>Delivery Location</th>
            <th>Pieces Purchased</th>
            <th>Amount</th>
            <th>Payment &amp; Mode</th>
            <th>Shiprocket</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.length ? filtered.map(o => {
            const d = o.delivery || {};
            const fullName = `${d.firstName || ''} ${d.lastName || ''}`.trim() || 'Guest';
            const itemsList = (o.items || []).map(i => `<div><strong>${esc(i.name)}</strong> × ${i.quantity} <span style="color:var(--muted)">(${inr((i.unitAmount || 0) / 100)})</span></div>`).join('');
            const canShip = o.mode === 'live' && o.paid_at && !o.shiprocket_order_id;
            const phoneLink = d.phone ? `<a href="tel:${esc(d.phone)}" style="text-decoration:underline;text-underline-offset:3px">${esc(d.phone)}</a>` : '';
            const emailLink = d.email ? `<a href="mailto:${esc(d.email)}" style="word-break:break-all">${esc(d.email)}</a>` : '';
            return `<tr>
              <td data-label="Customer" class="cell-customer">
                <strong style="font-size:15.5px;display:block">${esc(fullName)}</strong>
                <div style="color:var(--muted);font-size:13px">${phoneLink}${phoneLink && emailLink ? ' · ' : ''}${emailLink}</div>
                <div style="color:var(--muted);font-size:12px;margin-top:4px">${formatDate(o.paid_at || o.created_at)}</div>
              </td>
              <td data-label="Delivery">
                <div>${esc(d.address || '')}${d.address2 ? ', ' + esc(d.address2) : ''}</div>
                <div style="font-weight:600;margin-top:2px">${esc(d.city || '')}, ${esc(d.state || '')} — ${esc(d.pin || '')}</div>
              </td>
              <td data-label="Pieces">${itemsList || '—'}</td>
              <td data-label="Amount" class="cell-amount" style="white-space:nowrap;font-variant-numeric:tabular-nums">
                <strong style="font-size:16px;color:var(--wine)">${inr((o.amount_paise || 0) / 100)}</strong>
                <div style="font-size:12.5px;color:var(--muted)">Items ${inr((o.subtotal_paise || 0) / 100)} + Ship ${inr((o.shipping_paise || 0) / 100)}</div>
              </td>
              <td data-label="Payment">
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
                  <span class="badge ${o.paid_at ? 'badge-green' : 'badge-amber'}">${o.paid_at ? 'Paid' : 'Pending'}</span>
                  <span class="badge ${o.mode === 'live' ? 'badge-wine' : 'badge-neutral'}">${esc(o.mode)}</span>
                </div>
                ${o.razorpay_payment_id ? `<div style="font-size:12px;color:var(--muted);word-break:break-all">${esc(o.razorpay_payment_id)}</div>` : ''}
              </td>
              <td data-label="Shiprocket" class="cell-shiprocket">
                ${o.shiprocket_order_id
                  ? `<span class="badge badge-green">Created</span><div style="font-size:12px;color:var(--muted);margin-top:4px">SR #${esc(o.shiprocket_order_id)}<br>Ship #${esc(o.shiprocket_shipment_id)}</div>`
                  : canShip
                    ? `<button type="button" class="btn btn-sm btn-primary" data-ship-order="${esc(o.id)}">Ship via Shiprocket</button>`
                    : `<span class="badge badge-neutral">${o.mode === 'test' ? 'Test Mode' : 'Awaiting Payment'}</span>`}
              </td>
            </tr>`;
          }).join('') : `<tr class="empty-row"><td colspan="6" class="empty-state">No matching orders found.</td></tr>`}
        </tbody>
      </table>
    </div>`;
  } else if (state.ordersSubTab === 'reviews') {
    bodyHtml = `<div class="table-wrap responsive-cards"><table class="responsive-table">
      <thead><tr><th>Customer</th><th>Rating</th><th>Review</th><th>Date</th><th>Action</th></tr></thead>
      <tbody>${reviews.length ? reviews.map(r => `<tr>
        <td data-label="Customer"><strong>${esc(r.name)}</strong></td>
        <td data-label="Rating" style="color:var(--gold);letter-spacing:2px">${'★'.repeat(r.rating || 5)}</td>
        <td data-label="Review">${esc(r.comment)}</td>
        <td data-label="Date" style="white-space:nowrap;color:var(--muted);font-size:13px">${formatDate(r.created_at)}</td>
        <td data-label="Action"><button type="button" class="btn btn-sm btn-danger" data-del-review="${esc(r.id)}">Delete</button></td>
      </tr>`).join('') : `<tr class="empty-row"><td colspan="5" class="empty-state">No customer reviews yet.</td></tr>`}</tbody>
    </table></div>`;
  } else if (state.ordersSubTab === 'messages') {
    bodyHtml = `<div class="table-wrap responsive-cards"><table class="responsive-table">
      <thead><tr><th>Name</th><th>Email</th><th>Message</th><th>Received</th></tr></thead>
      <tbody>${messages.length ? messages.map(m => `<tr>
        <td data-label="Name"><strong>${esc(m.name)}</strong></td>
        <td data-label="Email"><a href="mailto:${esc(m.email)}" style="color:var(--wine);text-decoration:underline;word-break:break-all">${esc(m.email)}</a></td>
        <td data-label="Message">${esc(m.message)}</td>
        <td data-label="Received" style="white-space:nowrap;color:var(--muted);font-size:13px">${formatDate(m.created_at)}</td>
      </tr>`).join('') : `<tr class="empty-row"><td colspan="4" class="empty-state">No contact messages yet.</td></tr>`}</tbody>
    </table></div>`;
  } else {
    bodyHtml = `<div class="table-wrap responsive-cards"><table class="responsive-table">
      <thead><tr><th>Subscriber Email</th><th>Joined</th></tr></thead>
      <tbody>${subscribers.length ? subscribers.map(s => `<tr>
        <td data-label="Email"><strong style="word-break:break-all">${esc(s.email)}</strong></td>
        <td data-label="Joined" style="color:var(--muted);font-size:13px">${formatDate(s.created_at)}</td>
      </tr>`).join('') : `<tr class="empty-row"><td colspan="2" class="empty-state">No newsletter subscribers yet.</td></tr>`}</tbody>
    </table></div>`;
  }

  return `<div class="page-header">
    <div>
      <p class="eyebrow">Orders &amp; Community</p>
      <h1>Purchases &amp; Customer Activity</h1>
      <p class="sub">Inspect buyer details, Razorpay payments, Shiprocket dispatches, reviews, and inquiries.</p>
    </div>
  </div>
  <div class="sub-tabs">
    <button type="button" class="sub-tab ${state.ordersSubTab === 'orders' ? 'is-active' : ''}" data-subtab="orders">Purchases (${orders.length})</button>
    <button type="button" class="sub-tab ${state.ordersSubTab === 'reviews' ? 'is-active' : ''}" data-subtab="reviews">Reviews (${reviews.length})</button>
    <button type="button" class="sub-tab ${state.ordersSubTab === 'messages' ? 'is-active' : ''}" data-subtab="messages">Contact Messages (${messages.length})</button>
    <button type="button" class="sub-tab ${state.ordersSubTab === 'subscribers' ? 'is-active' : ''}" data-subtab="subscribers">Newsletter (${subscribers.length})</button>
  </div>
  ${bodyHtml}`;
}

function renderProductsPage() {
  if (!state.products) return `<div class="empty-state">Loading all products from Supabase…</div>`;
  const q = state.productSearch.trim().toLowerCase();
  const filtered = state.products.filter(p => {
    if (state.productCategory !== 'all' && p.category !== state.productCategory) return false;
    if (state.productStock === 'in' && !p.in_stock) return false;
    if (state.productStock === 'out' && p.in_stock) return false;
    if (q && !(p.name + ' ' + p.slug + ' ' + p.category + ' ' + (p.description || '')).toLowerCase().includes(q)) return false;
    return true;
  });

  const inStockTotal = state.products.filter(p => p.in_stock).length;

  return `<div class="page-header">
    <div>
      <p class="eyebrow">Catalogue &amp; Inventory</p>
      <h1>Product Manager</h1>
      <p class="sub">${state.products.length} total pieces (${inStockTotal} in stock · ${state.products.length - inStockTotal} sold out). Changes go live on the store and Razorpay checkout instantly.</p>
    </div>
    <div class="header-controls">
      <button type="button" class="btn btn-primary" id="btn-add-product">+ Add New Product</button>
    </div>
  </div>

  <div class="toolbar products-toolbar">
    <input class="input toolbar-search" id="prod-search" placeholder="Search by product name or category…" value="${esc(state.productSearch)}">
    <select class="select" id="prod-cat-filter">
      <option value="all" ${state.productCategory === 'all' ? 'selected' : ''}>All Categories</option>
      ${CATEGORIES.map(([slug, label]) => `<option value="${slug}" ${state.productCategory === slug ? 'selected' : ''}>${esc(label)}</option>`).join('')}
      <option value="jewellery-sets" ${state.productCategory === 'jewellery-sets' ? 'selected' : ''}>Jewellery Sets (Hidden)</option>
    </select>
    <select class="select" id="prod-stock-filter">
      <option value="all" ${state.productStock === 'all' ? 'selected' : ''}>All Stock (${state.products.length})</option>
      <option value="in" ${state.productStock === 'in' ? 'selected' : ''}>In Stock (${inStockTotal})</option>
      <option value="out" ${state.productStock === 'out' ? 'selected' : ''}>Sold Out (${state.products.length - inStockTotal})</option>
    </select>
    <span class="toolbar-count">Showing <strong>${filtered.length}</strong> pieces</span>
  </div>

  <div class="table-wrap products-table-wrap">
    <table class="products-table">
      <thead>
        <tr>
          <th style="width:92px">Preview</th>
          <th>Product Name &amp; Collections</th>
          <th>Category</th>
          <th>Price (INR)</th>
          <th>Availability</th>
          <th style="width:200px">Actions</th>
        </tr>
      </thead>
      <tbody>
        ${filtered.length ? filtered.map(p => {
          const cols = (p.collections || []).map(c => `<span class="badge badge-wine" style="margin-right:4px;margin-top:4px">${esc(c)}</span>`).join('');
          return `<tr>
            <td class="prod-cell-thumb"><img class="product-thumb" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"></td>
            <td class="product-title-cell prod-cell-info">
              <strong>${esc(p.name)}</strong>
              <small>${(p.images || []).length || 1} photo${((p.images || []).length || 1) === 1 ? '' : 's'}${p.finish ? ' · ' + esc(p.finish) + ' tone' : ''}</small>
              <div>${cols}</div>
            </td>
            <td class="prod-cell-cat"><span class="badge badge-neutral">${esc(CATEGORY_MAP.get(p.category) || p.category)}</span></td>
            <td class="prod-cell-price" style="white-space:nowrap;font-variant-numeric:tabular-nums">
              <strong style="font-size:17px">${inr(p.price)}</strong>
              ${p.mrp > p.price ? `<div style="font-size:12.5px;color:var(--muted);text-decoration:line-through">${inr(p.mrp)}</div>` : ''}
            </td>
            <td class="prod-cell-stock">
              <button type="button" class="stock-toggle ${p.in_stock ? 'in' : 'out'}" data-toggle-stock="${esc(p.slug)}">
                ${p.in_stock ? 'In Stock' : 'Sold Out'}
              </button>
            </td>
            <td class="prod-cell-actions">
              <div class="row-actions">
                <button type="button" class="btn btn-sm" data-edit-product="${esc(p.slug)}">Edit</button>
                <button type="button" class="btn btn-sm btn-danger" data-delete-product="${esc(p.slug)}">Remove</button>
              </div>
            </td>
          </tr>`;
        }).join('') : `<tr class="empty-row"><td colspan="6" class="empty-state">No products match your search or filter.</td></tr>`}
      </tbody>
    </table>
  </div>`;
}

function renderModal() {
  if (!state.modal) return '';
  if (state.modal.type === 'product') {
    const isEdit = Boolean(state.modal.slug);
    const d = state.modal.draft;
    const imgs = d.images || [];
    return `<div class="modal-backdrop" id="modal-backdrop">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-head">
          <h2 id="modal-title">${isEdit ? 'Edit Product' : 'Add New Product'}</h2>
          <button type="button" class="btn btn-sm" id="modal-close">Close</button>
        </div>
        <form id="product-form">
          <div class="field">
            <label for="pf-name">Product Name</label>
            <input id="pf-name" class="input" name="name" required maxlength="180" value="${esc(d.name || '')}" placeholder="e.g., Gold Pearl Drop Earrings">
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="pf-price">Selling Price (₹)</label>
              <input id="pf-price" class="input" name="price" type="number" min="1" step="1" required value="${esc(d.price ?? '')}" placeholder="599">
            </div>
            <div class="field">
              <label for="pf-mrp">MRP / Original Price (₹, optional)</label>
              <input id="pf-mrp" class="input" name="mrp" type="number" min="0" step="1" value="${esc(d.mrp ?? '')}" placeholder="799">
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="pf-cat">Category</label>
              <select id="pf-cat" class="select" name="category">
                ${CATEGORIES.map(([slug, label]) => `<option value="${slug}" ${d.category === slug ? 'selected' : ''}>${esc(label)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label for="pf-finish">Finish</label>
              <select id="pf-finish" class="select" name="finish">
                <option value="" ${!d.finish ? 'selected' : ''}>Not specified</option>
                <option value="gold" ${d.finish === 'gold' ? 'selected' : ''}>Gold tone</option>
                <option value="silver" ${d.finish === 'silver' ? 'selected' : ''}>Silver tone</option>
              </select>
            </div>
          </div>
          <div class="field">
            <span class="field-label">Stock Availability</span>
            <label class="checkbox-pill" style="width:fit-content">
              <input type="checkbox" name="in_stock" ${d.in_stock !== false ? 'checked' : ''}>
              <span>In stock and available for purchase</span>
            </label>
          </div>
          <div class="field">
            <span class="field-label">Shop by Collection &amp; Highlights</span>
            <div class="checkbox-group">
              ${COLLECTIONS.map(([slug, label]) => `<label class="checkbox-pill">
                <input type="checkbox" name="collections" value="${slug}" ${(d.collections || []).includes(slug) ? 'checked' : ''}>
                <span>${esc(label)}</span>
              </label>`).join('')}
            </div>
          </div>
          <div class="field">
            <label for="pf-desc">Description</label>
            <textarea id="pf-desc" class="textarea" name="description" placeholder="Describe the finish, styling, and craftsmanship…">${esc(d.description || '')}</textarea>
          </div>
          <div class="field">
            <span class="field-label">Product Preview Images (${imgs.length})</span>
            <div class="image-manager">
              ${imgs.map((url, i) => `<div class="img-tile">
                ${i === 0 ? '<span class="img-primary-tag">Primary</span>' : ''}
                <img src="${esc(url)}" alt="Product preview ${i + 1}">
                <div class="img-tile-actions">
                  ${i > 0 ? `<button type="button" data-img-primary="${i}">Make Main</button>` : '<span style="font-size:11px;color:var(--muted);padding:4px">Cover</span>'}
                  <button type="button" data-img-remove="${i}" style="color:var(--red)">Remove</button>
                </div>
              </div>`).join('')}
            </div>
            <div class="upload-box">
              <input id="pf-file-upload" type="file" accept="image/webp,image/jpeg,image/png" multiple style="font-size:13.5px">
              <span style="font-size:13px;color:var(--muted)">Uploads directly to Supabase Storage as optimized WebP.</span>
            </div>
            <div class="url-add-row">
              <input id="pf-url-input" class="input" placeholder="Or paste an image URL (https://…)">
              <button type="button" class="btn btn-sm" id="btn-add-img-url">Add URL</button>
            </div>
          </div>
          <div class="modal-foot">
            <button type="button" class="btn" id="modal-cancel">Cancel</button>
            <button type="submit" class="btn btn-primary" id="btn-save-product">${isEdit ? 'Save Changes' : 'Create Product'}</button>
          </div>
        </form>
      </div>
    </div>`;
  }

  if (state.modal.type === 'shiprocket') {
    return `<div class="modal-backdrop" id="modal-backdrop">
      <div class="modal" style="max-width:480px" role="dialog" aria-modal="true">
        <div class="modal-head">
          <h2>Create Shiprocket Shipment</h2>
          <button type="button" class="btn btn-sm" id="modal-close">Close</button>
        </div>
        <p style="margin:0 0 18px;font-size:14.5px;color:var(--muted)">Confirm packed box dimensions (cm) and weight (kg) before pushing this paid order to Shiprocket:</p>
        <form id="shiprocket-form">
          <div class="form-row-2">
            <div class="field"><label>Length (cm)</label><input class="input" name="length" type="number" step="0.5" min="1" value="14" required></div>
            <div class="field"><label>Breadth (cm)</label><input class="input" name="breadth" type="number" step="0.5" min="1" value="10" required></div>
          </div>
          <div class="form-row-2">
            <div class="field"><label>Height (cm)</label><input class="input" name="height" type="number" step="0.5" min="1" value="6" required></div>
            <div class="field"><label>Weight (kg)</label><input class="input" name="weight" type="number" step="0.05" min="0.05" value="0.25" required></div>
          </div>
          <div class="modal-foot">
            <button type="button" class="btn" id="modal-cancel">Cancel</button>
            <button type="submit" class="btn btn-primary" id="btn-confirm-ship">Push to Shiprocket</button>
          </div>
        </form>
      </div>
    </div>`;
  }

  if (state.modal.type === 'delete-product') {
    return `<div class="modal-backdrop" id="modal-backdrop">
      <div class="modal" style="max-width:460px" role="dialog" aria-modal="true">
        <div class="modal-head">
          <h2>Remove Product</h2>
          <button type="button" class="btn btn-sm" id="modal-close">Close</button>
        </div>
        <p style="margin:0;font-size:15px">Permanently remove <strong>${esc(state.modal.name)}</strong> from your catalogue? This cannot be undone.</p>
        <div class="modal-foot">
          <button type="button" class="btn" id="modal-cancel">Cancel</button>
          <button type="button" class="btn btn-danger" id="btn-confirm-delete">Delete Product</button>
        </div>
      </div>
    </div>`;
  }
  if (state.modal.type === 'blog') {
    return renderBlogModal(state.modal);
  }
  return '';
}

async function compressImageToDataUrl(file) {
  const bitmap = await createImageBitmap(file);
  const maxSide = 1000;
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  canvas.getContext('2d').drawImage(bitmap, 0, 0, w, h);
  bitmap.close?.();
  let dataUrl = canvas.toDataURL('image/webp', 0.82);
  if (!dataUrl.startsWith('data:image/webp')) {
    dataUrl = canvas.toDataURL('image/jpeg', 0.84);
  }
  return dataUrl;
}

function wireMapTooltips() {
  const box = document.querySelector('#india-map-box');
  const tip = document.querySelector('#map-tooltip');
  if (!box || !tip || !state.dashboard) return;
  const paidOrders = getFilteredOrders().filter(o => o.paid_at);
  const locMap = new Map();
  for (const order of paidOrders) {
    const loc = locateDelivery(order.delivery);
    const entry = locMap.get(loc.label) || { ...loc, orders: 0, revenue: 0 };
    entry.orders += 1;
    entry.revenue += (order.amount_paise || 0) / 100;
    locMap.set(loc.label, entry);
  }
  const locations = [...locMap.values()].sort((a, b) => b.revenue - a.revenue);
  const showTooltip = (loc, clientX, clientY) => {
    const rect = box.getBoundingClientRect();
    tip.innerHTML = `<strong>${esc(loc.label)}</strong><br>${loc.orders} ${loc.orders === 1 ? 'order' : 'orders'} · ${inr(loc.revenue)}`;
    const maxLeft = Math.max(12, rect.width - 196);
    const left = clientX ? Math.min(maxLeft, Math.max(12, clientX - rect.left + 12)) : 14;
    const top = clientY ? Math.max(12, Math.min(rect.height - 64, clientY - rect.top - 52)) : 14;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
    tip.classList.add('is-visible');
  };
  box.querySelectorAll('.map-hotspot').forEach(node => {
    const loc = locations[Number(node.dataset.locIdx)];
    if (!loc) return;
    node.addEventListener('mouseenter', ev => showTooltip(loc, ev.clientX, ev.clientY));
    node.addEventListener('click', ev => {
      ev.stopPropagation();
      showTooltip(loc, ev.clientX, ev.clientY);
    });
    node.addEventListener('mouseleave', () => tip.classList.remove('is-visible'));
  });
  box.addEventListener('click', () => tip.classList.remove('is-visible'));
}

function render() {
  document.body.classList.toggle('modal-open', Boolean(state.modal));
  if (!state.token) {
    renderLogin();
    return;
  }
  let content = '';
  if (state.page === 'overview') content = renderOverviewPage();
  else if (state.page === 'orders') content = renderOrdersPage();
  else if (state.page === 'content') content = renderSiteEditorPage(state.siteDraft, state.contentSubTab, state.savingSection);
  else content = renderProductsPage();
  app.innerHTML = renderShell(content);
  wireMapTooltips();
}

function syncProductDraftFromForm() {
  const form = document.querySelector('#product-form');
  if (!form || state.modal?.type !== 'product') return;
  const fd = new FormData(form);
  state.modal.draft = {
    ...state.modal.draft,
    name: String(fd.get('name') || ''),
    price: fd.get('price'),
    mrp: fd.get('mrp'),
    category: String(fd.get('category') || 'necklaces'),
    finish: String(fd.get('finish') || '') || null,
    in_stock: form.elements.in_stock.checked,
    collections: fd.getAll('collections').map(String),
    description: String(fd.get('description') || '')
  };
}

document.addEventListener('click', async event => {
  const target = event.target.closest('a, button');
  if (!target) return;

  if (target.dataset.nav) {
    event.preventDefault();
    navigate(target.dataset.nav);
    return;
  }
  if (target.id === 'btn-logout') { logout(); return; }
  if (target.id === 'btn-refresh') {
    if (state.page === 'products') await loadProducts();
    else if (state.page === 'content') await loadSiteContent();
    else await loadDashboard();
    notify('Data refreshed from Supabase.');
    return;
  }
  if (target.dataset.contentTab) {
    state.contentSubTab = target.dataset.contentTab;
    render();
    return;
  }
  if (target.dataset.saveSection) {
    await saveSiteSection(target.dataset.saveSection);
    return;
  }
  if (target.dataset.resetSection) {
    const key = target.dataset.resetSection;
    if (!window.confirm('Reset this section back to its original default text and images?')) return;
    try {
      await adminFetch({ action: 'reset-site-content', key }, true);
      state.siteDraft[key] = structuredClone(DEFAULT_SITE_CONTENT[key]);
      render();
      notify('Section reset to default and published.');
    } catch (err) {
      notify(err.message);
    }
    return;
  }
  if (target.id === 'btn-add-slide' && state.siteDraft) {
    const n = state.siteDraft.home.slides.length + 1;
    state.siteDraft.home.slides.push({
      name: `Slide ${n}`,
      label: 'New Edit',
      line: 'Crafted to',
      accent: 'shine daily.',
      description: state.siteDraft.home.defaultDescription,
      ctaText: 'Shop the edit',
      ctaHref: '/collections/new-in?sort=newest',
      image: 'campaign-portrait.webp'
    });
    render();
    return;
  }
  if (target.dataset.slideMove !== undefined && state.siteDraft) {
    const idx = Number(target.dataset.slideMove);
    const dir = Number(target.dataset.dir);
    const arr = state.siteDraft.home.slides;
    const swap = idx + dir;
    if (swap >= 0 && swap < arr.length) {
      [arr[idx], arr[swap]] = [arr[swap], arr[idx]];
      render();
    }
    return;
  }
  if (target.dataset.slideRemove !== undefined && state.siteDraft) {
    const idx = Number(target.dataset.slideRemove);
    if (state.siteDraft.home.slides.length > 1) {
      state.siteDraft.home.slides.splice(idx, 1);
      render();
    }
    return;
  }
  if (target.id === 'btn-add-event' && state.siteDraft) {
    state.siteDraft.home.events.push({
      image: 'event-diwali-2026.webp',
      date: 'Upcoming Date',
      title: 'Pop-Up Event',
      venue: 'Dehradun'
    });
    render();
    return;
  }
  if (target.dataset.eventRemove !== undefined && state.siteDraft) {
    const idx = Number(target.dataset.eventRemove);
    if (state.siteDraft.home.events.length > 1) {
      state.siteDraft.home.events.splice(idx, 1);
      render();
    }
    return;
  }
  if (target.id === 'btn-add-blog' && state.siteDraft) {
    state.modal = {
      type: 'blog',
      index: null,
      draft: { slug: '', label: 'Styling', title: '', image: 'editorial-bangles.webp', intro: '', paragraphs: [''] }
    };
    render();
    return;
  }
  if (target.dataset.editBlog !== undefined && state.siteDraft) {
    const idx = Number(target.dataset.editBlog);
    const art = state.siteDraft.blog.articles[idx];
    if (!art) return;
    state.modal = {
      type: 'blog',
      index: idx,
      draft: { ...art, paragraphs: [...(art.paragraphs || [])] }
    };
    render();
    return;
  }
  if (target.dataset.deleteBlog !== undefined && state.siteDraft) {
    const idx = Number(target.dataset.deleteBlog);
    const art = state.siteDraft.blog.articles[idx];
    if (art && state.siteDraft.blog.articles.length > 1 && window.confirm(`Delete blog post "${art.title}"?`)) {
      state.siteDraft.blog.articles.splice(idx, 1);
      await saveSiteSection('blog');
    }
    return;
  }
  if (target.id === 'btn-add-faq' && state.siteDraft) {
    state.siteDraft.faqs.items.push({ question: '', answer: '' });
    render();
    return;
  }
  if (target.dataset.faqRemove !== undefined && state.siteDraft) {
    const idx = Number(target.dataset.faqRemove);
    if (state.siteDraft.faqs.items.length > 1) {
      state.siteDraft.faqs.items.splice(idx, 1);
      render();
    }
    return;
  }
  if (target.dataset.mode) {
    state.modeFilter = target.dataset.mode;
    render();
    return;
  }
  if (target.dataset.subtab) {
    state.ordersSubTab = target.dataset.subtab;
    render();
    return;
  }
  if (target.id === 'modal-close' || target.id === 'modal-cancel') {
    state.modal = null;
    render();
    return;
  }
  if (target.id === 'btn-add-product') {
    state.modal = {
      type: 'product',
      slug: null,
      draft: { name: '', price: '', mrp: '', category: 'necklaces', finish: null, in_stock: true, collections: [], description: '', images: [] }
    };
    render();
    return;
  }
  if (target.dataset.editProduct) {
    const prod = (state.products || []).find(p => p.slug === target.dataset.editProduct);
    if (!prod) return;
    state.modal = {
      type: 'product',
      slug: prod.slug,
      draft: {
        name: prod.name,
        price: prod.price,
        mrp: prod.mrp,
        category: prod.category,
        finish: prod.finish || null,
        in_stock: Boolean(prod.in_stock),
        collections: [...(prod.collections || [])],
        description: prod.description || '',
        images: [...(Array.isArray(prod.images) && prod.images.length ? prod.images : [prod.image].filter(Boolean))]
      }
    };
    render();
    return;
  }
  if (target.dataset.deleteProduct) {
    const prod = (state.products || []).find(p => p.slug === target.dataset.deleteProduct);
    if (!prod) return;
    state.modal = { type: 'delete-product', slug: prod.slug, name: prod.name };
    render();
    return;
  }
  if (target.id === 'btn-confirm-delete' && state.modal?.type === 'delete-product') {
    const { slug, name } = state.modal;
    target.disabled = true;
    try {
      await adminFetch({ action: 'delete-product', slug }, true);
      state.products = (state.products || []).filter(p => p.slug !== slug);
      state.dashboard = null;
      state.modal = null;
      render();
      notify(`Removed "${name}".`);
    } catch (err) {
      target.disabled = false;
      notify(err.message);
    }
    return;
  }
  if (target.dataset.toggleStock) {
    const slug = target.dataset.toggleStock;
    const prod = (state.products || []).find(p => p.slug === slug);
    if (!prod) return;
    const next = !prod.in_stock;
    target.disabled = true;
    try {
      const res = await adminFetch({ action: 'update-product', slug, product: { in_stock: next } }, true);
      Object.assign(prod, res.product);
      state.dashboard = null;
      render();
      notify(`${prod.name}: marked ${next ? 'In Stock' : 'Sold Out'}.`);
    } catch (err) {
      target.disabled = false;
      notify(err.message);
    }
    return;
  }
  if (target.dataset.imgPrimary !== undefined && state.modal?.type === 'product') {
    syncProductDraftFromForm();
    const idx = Number(target.dataset.imgPrimary);
    const imgs = [...state.modal.draft.images];
    const [picked] = imgs.splice(idx, 1);
    if (picked) state.modal.draft.images = [picked, ...imgs];
    render();
    return;
  }
  if (target.dataset.imgRemove !== undefined && state.modal?.type === 'product') {
    syncProductDraftFromForm();
    const idx = Number(target.dataset.imgRemove);
    state.modal.draft.images = state.modal.draft.images.filter((_, i) => i !== idx);
    render();
    return;
  }
  if (target.id === 'btn-add-img-url' && state.modal?.type === 'product') {
    syncProductDraftFromForm();
    const urlInput = document.querySelector('#pf-url-input');
    const url = (urlInput?.value || '').trim();
    if (!/^https?:\/\/|^\//.test(url)) { notify('Enter a valid image URL.'); return; }
    state.modal.draft.images = [...state.modal.draft.images, url];
    render();
    return;
  }
  if (target.dataset.shipOrder) {
    state.modal = { type: 'shiprocket', orderId: target.dataset.shipOrder };
    render();
    return;
  }
  if (target.dataset.delReview) {
    const id = target.dataset.delReview;
    target.disabled = true;
    try {
      await adminFetch({ action: 'delete-review', id }, true);
      if (state.dashboard?.reviews) {
        state.dashboard.reviews = state.dashboard.reviews.filter(r => r.id !== id);
      }
      render();
      notify('Review deleted.');
    } catch (err) {
      target.disabled = false;
      notify(err.message);
    }
  }
});

document.addEventListener('input', event => {
  const el = event.target;
  if (el.id === 'margin-slider') {
    state.marginPct = Number(el.value);
    localStorage.setItem(MARGIN_KEY, String(state.marginPct));
    render();
    document.querySelector('#margin-slider')?.focus();
    return;
  }
  if (el.id === 'order-search') {
    state.orderSearch = el.value;
    const pos = el.selectionStart;
    render();
    const next = document.querySelector('#order-search');
    if (next) { next.focus(); next.setSelectionRange(pos, pos); }
    return;
  }
  if (el.id === 'prod-search') {
    state.productSearch = el.value;
    const pos = el.selectionStart;
    render();
    const next = document.querySelector('#prod-search');
    if (next) { next.focus(); next.setSelectionRange(pos, pos); }
    return;
  }
  if (!state.siteDraft) return;
  if (el.dataset.slideField) {
    const i = Number(el.dataset.idx);
    const field = el.dataset.slideField;
    const slide = state.siteDraft.home.slides[i];
    if (!slide) return;
    slide[field] = el.value;
    const card = el.closest('[data-slide-card]');
    if (card) {
      if (field === 'name') {
        const h3 = card.querySelector('.slide-card-top h3');
        if (h3) h3.textContent = el.value || `Slide ${i + 1}`;
      }
      if (field === 'label') {
        const tag = card.querySelector('.hero-mini-tag');
        if (tag) tag.textContent = `Cut 0${i + 1} · ${el.value || 'Featured'}`;
      }
      if (field === 'line') {
        const span = card.querySelector('.hero-mini-title span');
        if (span) span.textContent = el.value || 'Your headline';
      }
      if (field === 'accent') {
        const em = card.querySelector('.hero-mini-title em');
        if (em) em.textContent = el.value || 'accent.';
      }
      if (field === 'description') {
        const p = card.querySelector('.hero-mini-desc');
        if (p) p.textContent = el.value.slice(0, 120);
      }
      if (field === 'ctaText') {
        const btn = card.querySelector('.hero-mini-btn');
        if (btn) btn.textContent = (el.value || 'Shop the edit') + ' →';
      }
    }
    return;
  }
  if (el.dataset.homeField) {
    state.siteDraft.home[el.dataset.homeField] = el.value;
    return;
  }
  if (el.dataset.atelierField) {
    state.siteDraft.home.atelier[el.dataset.atelierField] = el.value;
    return;
  }
  if (el.dataset.secField) {
    state.siteDraft.home.sections[el.dataset.secField] = el.value;
    return;
  }
  if (el.dataset.eventField) {
    const ev = state.siteDraft.home.events[Number(el.dataset.idx)];
    if (ev) ev[el.dataset.eventField] = el.value;
    return;
  }
  if (el.dataset.aboutField) {
    if (el.dataset.aboutField === 'paragraphs') {
      state.siteDraft.about.paragraphs = el.value.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
    } else {
      state.siteDraft.about[el.dataset.aboutField] = el.value;
    }
    return;
  }
  if (el.dataset.blogMeta) {
    state.siteDraft.blog[el.dataset.blogMeta] = el.value;
    return;
  }
  if (el.dataset.faqField) {
    const item = state.siteDraft.faqs.items[Number(el.dataset.idx)];
    if (item) item[el.dataset.faqField] = el.value;
    return;
  }
  if (el.dataset.contactField) {
    if (el.dataset.contactField === 'paragraphs') {
      state.siteDraft.contact.paragraphs = el.value.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
    } else {
      state.siteDraft.contact[el.dataset.contactField] = el.value;
    }
  }
});

document.addEventListener('change', async event => {
  const el = event.target;
  if (el.id === 'order-status-filter') { state.orderStatusFilter = el.value; render(); return; }
  if (el.id === 'prod-cat-filter') { state.productCategory = el.value; render(); return; }
  if (el.id === 'prod-stock-filter') { state.productStock = el.value; render(); return; }
  if (el.id === 'about-bold-toggle' && state.siteDraft) {
    state.siteDraft.about.boldAll = el.checked;
    return;
  }
  if (el.dataset.slideField === 'ctaHref' && state.siteDraft) {
    const slide = state.siteDraft.home.slides[Number(el.dataset.idx)];
    if (slide) slide.ctaHref = el.value;
    return;
  }
  if (el.dataset.uploadTarget && el.files?.[0]) {
    const targetKind = el.dataset.uploadTarget;
    const idx = Number(el.dataset.uploadIdx);
    const file = el.files[0];
    notify('Optimizing and uploading photo…');
    try {
      const dataUrl = await compressImageToDataUrl(file);
      const res = await adminFetch({ action: 'upload-image', dataUrl }, true);
      if (res.url) {
        if (targetKind === 'slide' && state.siteDraft?.home.slides[idx]) {
          state.siteDraft.home.slides[idx].image = res.url;
        } else if (targetKind === 'atelier' && state.siteDraft?.home.atelier) {
          state.siteDraft.home.atelier.image = res.url;
        } else if (targetKind === 'event' && state.siteDraft?.home.events[idx]) {
          state.siteDraft.home.events[idx].image = res.url;
        } else if (targetKind === 'about' && state.siteDraft?.about) {
          state.siteDraft.about.image = res.url;
        } else if (targetKind === 'blog-modal' && state.modal?.type === 'blog') {
          const form = document.querySelector('#blog-form');
          if (form) {
            const fd = new FormData(form);
            state.modal.draft.label = String(fd.get('label') || '');
            state.modal.draft.title = String(fd.get('title') || '');
            state.modal.draft.intro = String(fd.get('intro') || '');
            state.modal.draft.paragraphs = String(fd.get('body') || '').split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
          }
          state.modal.draft.image = res.url;
        }
        render();
        notify('Photo uploaded! Tap Save & Publish to make it live.');
      }
    } catch (err) {
      notify(err.message);
    }
    return;
  }

  if (el.id === 'pf-file-upload' && el.files?.length && state.modal?.type === 'product') {
    syncProductDraftFromForm();
    const files = [...el.files];
    notify(`Uploading ${files.length} image${files.length === 1 ? '' : 's'} to Supabase Storage…`);
    for (const file of files) {
      try {
        const dataUrl = await compressImageToDataUrl(file);
        const res = await adminFetch({ action: 'upload-image', dataUrl }, true);
        if (res.url) state.modal.draft.images = [...state.modal.draft.images, res.url];
      } catch (err) {
        notify(err.message);
      }
    }
    render();
    notify('Image uploaded to Supabase Storage.');
  }
});

document.addEventListener('submit', async event => {
  const form = event.target;
  if (form.id === 'login-form') {
    event.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    state.loginError = '';
    const fd = new FormData(form);
    try {
      const res = await adminFetch({
        action: 'login',
        username: String(fd.get('username') || '').trim(),
        password: String(fd.get('password') || '')
      }, true);
      state.token = res.token;
      state.username = res.username || 'admin';
      sessionStorage.setItem(TOKEN_KEY, state.token);
      render();
      if (state.page === 'products') await loadProducts();
      else if (state.page === 'content') await loadSiteContent();
      else await loadDashboard();
    } catch (err) {
      state.loginError = err.message;
      render();
    }
    return;
  }

  if (form.id === 'product-form' && state.modal?.type === 'product') {
    event.preventDefault();
    syncProductDraftFromForm();
    const d = state.modal.draft;
    if (!d.images?.length) {
      notify('Please upload or add at least one product image.');
      return;
    }
    const btn = document.querySelector('#btn-save-product');
    if (btn) btn.disabled = true;
    const payload = {
      name: d.name,
      price: Number(d.price),
      mrp: d.mrp !== '' && d.mrp !== null && d.mrp !== undefined ? Number(d.mrp) : Number(d.price),
      category: d.category,
      finish: d.finish,
      in_stock: d.in_stock,
      collections: d.collections,
      description: d.description,
      image: d.images[0],
      images: d.images
    };
    try {
      if (state.modal.slug) {
        const res = await adminFetch({ action: 'update-product', slug: state.modal.slug, product: payload }, true);
        const idx = (state.products || []).findIndex(p => p.slug === state.modal.slug);
        if (idx >= 0) state.products[idx] = res.product;
        notify(`Updated "${res.product.name}".`);
      } else {
        const res = await adminFetch({ action: 'create-product', product: payload }, true);
        state.products = [res.product, ...(state.products || [])];
        notify(`Added "${res.product.name}".`);
      }
      state.dashboard = null;
      state.modal = null;
      render();
    } catch (err) {
      if (btn) btn.disabled = false;
      notify(err.message);
    }
    return;
  }

  if (form.id === 'blog-form' && state.modal?.type === 'blog' && state.siteDraft) {
    event.preventDefault();
    const fd = new FormData(form);
    const title = String(fd.get('title') || '').trim();
    const slug = state.modal.draft.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || ('post-' + Date.now());
    const article = {
      slug,
      label: String(fd.get('label') || 'Styling').trim(),
      title,
      image: state.modal.draft.image || 'editorial-bangles.webp',
      intro: String(fd.get('intro') || '').trim(),
      paragraphs: String(fd.get('body') || '').split(/\n\s*\n/).map(s => s.trim()).filter(Boolean)
    };
    if (state.modal.index !== null && state.modal.index !== undefined) {
      state.siteDraft.blog.articles[state.modal.index] = article;
    } else {
      state.siteDraft.blog.articles.unshift(article);
    }
    state.modal = null;
    await saveSiteSection('blog');
    return;
  }

  if (form.id === 'shiprocket-form' && state.modal?.type === 'shiprocket') {
    event.preventDefault();
    const btn = document.querySelector('#btn-confirm-ship');
    if (btn) btn.disabled = true;
    const fd = new FormData(form);
    try {
      const res = await adminFetch({
        action: 'fulfill-order',
        orderId: state.modal.orderId,
        package: {
          length: Number(fd.get('length')),
          breadth: Number(fd.get('breadth')),
          height: Number(fd.get('height')),
          weight: Number(fd.get('weight'))
        }
      }, true);
      state.modal = null;
      await loadDashboard();
      notify(`Shiprocket order #${res.shiprocketOrderId} created.`);
    } catch (err) {
      if (btn) btn.disabled = false;
      notify(err.message);
    }
  }
});

window.addEventListener('popstate', () => {
  state.page = currentPage();
  render();
  if (state.token) {
    if (state.page === 'products' && !state.products) void loadProducts();
    if (state.page === 'content' && !state.siteDraft) void loadSiteContent();
    if ((state.page === 'overview' || state.page === 'orders') && !state.dashboard) void loadDashboard();
  }
});

render();
if (state.token) {
  if (state.page === 'products') void loadProducts();
  else if (state.page === 'content') void loadSiteContent();
  else void loadDashboard();
}
