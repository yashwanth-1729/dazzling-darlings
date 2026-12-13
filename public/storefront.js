import { articles, bestSellers as initialBestSellers, catalogImported, categories, collectionMembership, curatedCollections, faqs, pages, products as initialProducts } from './catalog.js';

const icons = {
  search: '<circle cx="10.7" cy="10.7" r="6.7"/><path d="m16 16 4.5 4.5"/>',
  person: '<circle cx="12" cy="7.5" r="3.4"/><path d="M5 21v-2a5.2 5.2 0 0 1 5.2-5.2h3.6A5.2 5.2 0 0 1 19 19v2"/>',
  heart: '<path d="M20.8 4.9a5.1 5.1 0 0 0-7.2 0L12 6.5l-1.6-1.6a5.1 5.1 0 0 0-7.2 7.2l1.6 1.6 7.2 7.2 7.2-7.2 1.6-1.6a5.1 5.1 0 0 0 0-7.2Z"/>',
  bag: '<path d="M4 7h16l1 13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1L4 7Zm0 0 2-4h12l2 4M8 10a4 4 0 0 0 8 0"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  previous: '<path d="m15 18-6-6 6-6"/>',
  next: '<path d="m9 18 6-6-6-6"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  pause: '<path d="M9 5H6v14h3zm9 0h-3v14h3z"/>',
  play: '<path d="m6 4 14 8-14 8Z"/>',
  plus: '<path d="M12 5v14m-7-7h14"/>',
  minus: '<path d="M5 12h14"/>',
  diamond: '<path d="M12 1 22 12 12 23 2 12Zm0 0 5 11-5 11-5-11Zm-10 11h20"/>'
};

function icon(name, className = '') {
  return '<svg class="' + className + '" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';
}

const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[ch]);
const price = value => '₹' + new Intl.NumberFormat('en-IN').format(value);
const pathFor = slug => '/products/' + slug;
const embedded = document.querySelector('#embedded-assets');
const assetData = embedded ? JSON.parse(embedded.textContent) : {};
const image = name => (!name ? '' : /^(https?:)?\//.test(name) ? name : (assetData[name] || '/assets/' + name));
let products = [...initialProducts];
let bestSellers = [...initialBestSellers];
for (const product of products) {
  if (product.image.startsWith('/assets/')) product.image = image(product.slug + '.webp');
}
const inFile = Boolean(embedded);
const routeOrigin = 'https://dazzling-darlings.local';
const currentRoute = () => new URL(inFile ? (location.hash.startsWith('#/') ? location.hash.slice(1) : '/') : location.pathname + location.search, routeOrigin);
function writeRoute(url, replace = false) {
  const route = url.pathname + url.search;
  history[replace ? 'replaceState' : 'pushState'](null, '', inFile ? '#' + route : route);
}
const main = document.querySelector('#main');
const header = document.querySelector('#masthead');
const footer = document.querySelector('#footer');
const bagDialog = document.querySelector('#bag-dialog');
const searchDialog = document.querySelector('#search-dialog');
const menuDialog = document.querySelector('#menu-dialog');
const reviewDialog = document.querySelector('#review-dialog');
const photoDialog = document.querySelector('#photo-dialog');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const lookup = new Map(products.map(product => [product.slug, product]));
const categoryName = slug => categories.find(category => category[0] === slug)?.[1] || 'All pieces';
const collections = new Map(curatedCollections);
const featuredCollections = curatedCollections;
const categoryCollections = [];
const newArrivalsPath = '/collections/new-in?sort=newest';
const pageSize = 24;
let priceCap = Math.ceil(Math.max(...products.flatMap(p => [p.price, ...(p.variants || []).map(v => v.price)])) / 100) * 100;
const categoryCovers = {
  earrings: image('cover-earrings.webp'),
  necklaces: image('cover-necklaces.webp'),
  rings: image('cover-rings.webp'),
  bracelets: lookup.get('zigzag-bangles-in-pair-large-size')?.images?.[1] || image('zirconia-clover-bangle.webp'),
  handchains: image('minimal-stone-handchain.webp'),
  anklets: 'https://bdqukhukqhmmpxzqsaez.supabase.co/storage/v1/object/public/product-images/943b170c39f99cd4.webp'
};

function categoryArt(slug) {
  return categoryCovers[slug] || products.find(product => product.category === slug)?.image;
}

const homeFeaturedSpecs = [
  ['victoria-stone-bangle-openable', 'home-victoria-stone-bangle.webp'],
  ['bold-bamboo-bangle', 'home-bold-bamboo-bangle.webp'],
  ['zirconia-clover-bangle', 'home-zirconia-clover-bangle.webp'],
  ['chaand-cuff-adjustable', 'home-chaand-cuff.webp'],
  ['gold-protector-necklace', 'home-gold-protector-necklace.webp'],
  ['solitaire-square-necklace', 'home-solitaire-square-necklace.webp'],
  ['gold-clover-necklace', 'home-gold-clover-necklace.webp'],
  ['eterna-tennis-bangle', 'home-eterna-tennis-bangle.webp']
];
let newPieces = catalogImported ? products : products.filter(product => product.newest);
let homeFeatured = [];
function rebuildDerivedCatalog() {
  lookup.clear();
  for (const product of products) lookup.set(product.slug, product);
  priceCap = Math.ceil(Math.max(100, ...products.flatMap(p => [p.price, ...(p.variants || []).map(v => v.price)])) / 100) * 100;
  newPieces = catalogImported ? products : products.filter(product => product.newest);
  homeFeatured = homeFeaturedSpecs.flatMap(([slug, photo]) => {
    const product = lookup.get(slug);
    return product ? [{ ...product, image: image(photo) }] : [];
  });
}
rebuildDerivedCatalog();

let runtimePromise;
function getRuntime() {
  if (inFile) return Promise.resolve({});
  if (!runtimePromise) {
    runtimePromise = fetch('/runtime.json').then(res => res.ok ? res.json() : {}).catch(() => ({}));
  }
  return runtimePromise;
}

let liveReviews = null;
async function supabaseRest(path, options = {}) {
  const { checkoutOrigin: url, supabaseKey: key } = await getRuntime();
  if (!url || !key) return null;
  const response = await fetch(url + '/rest/v1/' + path, {
    ...options,
    headers: {
      apikey: key,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  if (!response.ok) throw new Error('Supabase request failed.');
  if (response.status === 204) return null;
  return response.json().catch(() => null);
}

let liveSiteContent = {};
let liveArticles = articles.map(a => ({ ...a, paragraphs: [...a.paragraphs] }));
let liveFaqs = faqs.map(([q, a]) => [q, [...a]]);
let blogMeta = { eyebrow: 'The blog', title: 'Notes on wearing it well' };
const defaultHomeCopy = {
  campaignLabel: 'Dazzling Darlings · Campaign 01',
  campaignDisclaimer: 'AI campaign imagery · not catalogue photography',
  defaultDescription: 'Statement cuffs, sculpted bangles and earrings with presence, chosen for women who wear their jewellery first and the outfit second.',
  defaultCtaText: 'Shop the edit',
  defaultCtaHref: '/collections/all',
  tickerText: 'Waterproof and Anti-Tarnish Gold Plated Jewellery',
  sections: {
    newArrivalsTitle: 'New Arrivals',
    newArrivalsEyebrow: 'Recently added to the edit',
    categoryTitle: 'SHOP BY CATEGORY',
    categoryEyebrow: 'Explore by style',
    collectionsTitle: 'Collections',
    collectionsEyebrow: 'Explore the edits',
    bestSellersTitle: 'Best Sellers',
    bestSellersEyebrow: 'Chosen for the edit',
    reviewsTitle: 'REVIEWS',
    reviewsEyebrow: 'A little word from our community',
    faqTitle: 'FAQS',
    faqEyebrow: 'Good to know',
    eventsTitle: 'Dazzling IRL',
    eventsEyebrow: 'Find us in person',
    newsletterEyebrow: 'First to know',
    newsletterTitle: 'Hear when the atelier opens.'
  },
  atelier: {
    eyebrow: 'The atelier',
    image: 'atelier-portrait.webp',
    quote: 'We think fine taste should not require a fine-jewellery budget. So we edit hard, keep the line small, and design every piece to be worn',
    quoteAccent: 'more than once.',
    ctaText: 'Read our story'
  },
  events: [
    { image: 'event-diwali-2025.webp', alt: 'Boutique stall display with a branded cloth and handwritten notes', date: '14th–18th October 2025', title: 'Diwali Carnival', venue: 'Max Hospital Dehradun' },
    { image: 'event-diwali-2026.webp', alt: 'Jewellery stall at the Diwali Carnival at Max Hospital, Dehradun', date: '2–6 November 2026', title: 'Diwali Carnival', venue: 'Max Hospital, Dehradun' },
    { image: 'event-halloween.webp', alt: 'Jewellery stall at Halloween Fest in Dehradun', date: '31 October 2026', title: 'Halloween Fest', venue: 'Punnya The Experiential School, Dehradun' }
  ]
};
let homeCopy = structuredClone(defaultHomeCopy);

function applySiteContent(rows) {
  if (!Array.isArray(rows) || !rows.length) return false;
  const map = {};
  for (const row of rows) {
    if (row?.key && row?.data && typeof row.data === 'object') map[row.key] = row.data;
  }
  liveSiteContent = map;
  if (map.home) {
    const h = map.home;
    homeCopy = {
      ...defaultHomeCopy,
      ...h,
      sections: { ...defaultHomeCopy.sections, ...(h.sections || {}) },
      atelier: { ...defaultHomeCopy.atelier, ...(h.atelier || {}) },
      events: Array.isArray(h.events) && h.events.length ? h.events : defaultHomeCopy.events
    };
    if (Array.isArray(h.slides) && h.slides.length) {
      cuts = h.slides.filter(s => s && s.image).map((s, idx) => ({
        name: s.name || `Slide ${idx + 1}`,
        label: s.label || `Slide ${idx + 1}`,
        line: s.line || '',
        accent: s.accent || '',
        description: s.description || '',
        ctaText: s.ctaText || '',
        ctaHref: s.ctaHref || '',
        image: s.image,
        width: 1080,
        height: 1350,
        alt: s.alt || s.label || s.name || 'Campaign slide'
      }));
    }
  }
  if (map.about) {
    const a = map.about;
    pages.about = {
      ...pages.about,
      label: a.label ?? pages.about.label,
      title: a.title ?? pages.about.title,
      image: a.image || pages.about.image,
      caption: a.caption ?? pages.about.caption,
      boldAll: a.boldAll !== undefined ? Boolean(a.boldAll) : true,
      paragraphs: Array.isArray(a.paragraphs) && a.paragraphs.length ? a.paragraphs : pages.about.paragraphs
    };
  }
  if (map.blog) {
    const b = map.blog;
    blogMeta = {
      eyebrow: b.eyebrow || blogMeta.eyebrow,
      title: b.title || blogMeta.title
    };
    if (Array.isArray(b.articles) && b.articles.length) {
      liveArticles = b.articles.map(art => ({
        slug: String(art.slug || '').trim() || 'note',
        label: art.label || 'Journal',
        title: art.title || 'Untitled Note',
        image: art.image || 'editorial-bangles.webp',
        intro: art.intro || '',
        paragraphs: Array.isArray(art.paragraphs) ? art.paragraphs : [String(art.paragraphs || '')].filter(Boolean)
      }));
    }
  }
  if (map.faqs && Array.isArray(map.faqs.items) && map.faqs.items.length) {
    liveFaqs = map.faqs.items
      .filter(it => it && it.question)
      .map(it => [
        String(it.question),
        Array.isArray(it.answer) ? it.answer : String(it.answer || '').split(/\n\s*\n/).map(s => s.trim()).filter(Boolean)
      ]);
  }
  if (map.contact) {
    const c = map.contact;
    pages.contact = {
      ...pages.contact,
      label: c.label ?? pages.contact.label,
      title: c.title ?? pages.contact.title,
      paragraphs: Array.isArray(c.paragraphs) && c.paragraphs.length ? c.paragraphs : pages.contact.paragraphs
    };
  }
  return true;
}

async function hydrateFromSupabase() {
  try {
    const [rows, reviews, siteRows] = await Promise.all([
      supabaseRest('products?select=*&in_stock=eq.true&category=neq.jewellery-sets&order=sort_order.asc&limit=1000'),
      supabaseRest('product_reviews?select=name,rating,comment,created_at&order=created_at.desc&limit=50'),
      supabaseRest('site_content?select=key,data').catch(() => [])
    ]);
    let shouldRender = false;
    if (applySiteContent(siteRows)) shouldRender = true;
    if (Array.isArray(rows) && rows.length > 0) {
      products = rows.map(row => ({
        slug: row.slug,
        sku: row.sku,
        name: row.name,
        category: row.category,
        sourceCategory: row.source_category || '',
        description: row.description || '',
        finish: row.finish || null,
        price: Number(row.price),
        mrp: Number(row.mrp ?? row.price),
        inStock: Boolean(row.in_stock),
        image: row.image,
        images: Array.isArray(row.images) && row.images.length ? row.images : [row.image],
        details: Array.isArray(row.details) ? row.details : [],
        sizeGuide: row.size_guide || '',
        variants: Array.isArray(row.variants) ? row.variants : [],
        rating: Number(row.rating || 0),
        reviewCount: Number(row.review_count || 0),
        sourceUrl: row.source_url || ''
      }));
      for (const key of Object.keys(collectionMembership)) collectionMembership[key] = new Set();
      for (const row of rows) {
        for (const col of (row.collections || [])) {
          if (!collectionMembership[col]) collectionMembership[col] = new Set();
          collectionMembership[col].add(row.sku);
        }
      }
      bestSellers = products.filter(p => collectionMembership.bestsellers?.has(p.sku)).map(p => p.slug);
      rebuildDerivedCatalog();
      shouldRender = true;
    }
    if (shouldRender && !document.querySelector('dialog[open]') && currentRoute().pathname !== '/checkout') {
      render({ keepScroll: true });
    }
    if (Array.isArray(reviews)) {
      liveReviews = reviews.map(r => ({ name: r.name, rating: r.rating, message: r.comment, verified: true }));
      const list = document.querySelector('#home-review-list');
      if (list) list.innerHTML = reviewList();
    }
  } catch {
    // Keep bundled fallback catalog when offline or unconfigured.
  }
}

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('dd-' + key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem('dd-' + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const storedBag = load('bag', {});
const storedWishlist = load('wishlist', []);
const state = {
  bag: Object.fromEntries(Object.entries(storedBag || {}).filter(([slug, count]) =>
    lookup.has(slug) && Number.isInteger(count) && count > 0 && count <= 99
  )),
  wishlist: new Set(Array.isArray(storedWishlist) ? storedWishlist.filter(slug => lookup.has(slug)) : []),
  quantity: 1,
  photo: 0,
  filter: null,
  cut: 0,
  paused: reducedMotion.matches,
  campaignTimer: 0
};
let revealObserver;
let carouselTimer;
let toastTimer;
let lastTouch;
const cutDuration = 6800;
let cuts = [
  { name: 'Portrait', label: 'The Gold Edit', line: 'Made to be', accent: 'noticed.', image: 'campaign-portrait.webp', width: 1080, height: 1350, alt: 'Model in a red leather jacket wearing gold statement earrings' },
  { name: 'Ear', label: 'The ear', line: 'Styled to', accent: 'be you.', image: 'campaign-ear.webp', width: 900, height: 1200, alt: 'Close campaign crop of a statement earring' },
  { name: 'Wrist', label: 'The wrist', line: 'Worn bold,', accent: 'worn daily.', image: 'campaign-wrist.webp', width: 1000, height: 1000, alt: 'Close campaign crop of a cuff on the wrist' }
];

const bagCount = () => Object.values(state.bag).reduce((total, count) => total + count, 0);
const subtotal = () => Object.entries(state.bag).reduce((total, [slug, count]) => total + lookup.get(slug).price * count, 0);

function linkButton(label, href, style = 'button button-wine') {
  return `<a class="${style}" href="${href}">${label}</a>`;
}

function iconButton(action, label, name, className = '') {
  return `<button type="button" class="icon-button ${className}" data-action="${action}" aria-label="${label}">${icon(name)}</button>`;
}

function newsletterForm() {
  return `<form class="newsletter-form" data-form="newsletter">
    <div class="newsletter-line"><input name="email" type="email" autocomplete="email" aria-label="Email" placeholder="Your email address" required>
    <button class="eyebrow" type="submit">Subscribe</button></div>
    <label class="consent"><input name="consent" type="checkbox" required>
    <span>I agree to receive occasional letters about new pieces. Unsubscribe any time.</span></label>
  </form>`;
}

function renderShell() {
  const path = currentRoute().pathname;
  header.innerHTML = `<div class="header-inner">
    <div class="header-leading">
      ${iconButton('menu', 'Open menu', 'menu', 'mobile-menu-trigger')}
      <button type="button" class="icon-button header-search" data-action="search" aria-label="Search">${icon('search')}<span>Search</span></button>
    </div>
    <a class="wordmark" href="/"><span>Dazzling Darlings</span><span class="eyebrow">Jewellery atelier · India</span></a>
    <div class="header-actions">
      <a href="/wishlist" class="icon-button wishlist-icon" aria-label="Wishlist">${icon('heart')}</a>
      <button type="button" class="icon-button bag-icon" data-action="bag" aria-label="Open bag, ${bagCount()} items">${icon('bag')}<sup>${bagCount()}</sup></button>
      <a href="/account" class="icon-button account-icon" aria-label="Account">${icon('person')}</a>
    </div>
  </div>
  <nav class="primary-nav" aria-label="Primary">
    <a class="${path === '/' ? 'active' : ''}" href="/">Home</a>
    <a class="${path === '/pages/about' ? 'active' : ''}" href="/pages/about">About Us</a>
    <a class="${path === '/collections/new-in' ? 'active' : ''}" href="${newArrivalsPath}">New Arrivals</a>
    <div class="nav-dropdown">
      <button type="button" class="shop-toggle ${path === '/collections/all' || categories.some(([slug]) => path === '/collections/' + slug) ? 'active' : ''}" data-action="nav-menu" aria-expanded="false" aria-controls="shop-menu">Shop by Category ${icon('chevron')}</button>
      <div id="shop-menu" class="shop-menu category-menu" hidden>
        <a class="category-menu-all" href="/collections/all">View all jewellery ${icon('arrow')}</a>
        <ul class="category-menu-links">${categories.map(([slug, title]) => `<li><a href="/collections/${slug}">${title}</a></li>`).join('')}</ul>
      </div>
    </div>
    ${featuredCollections.length ? `<div class="nav-dropdown">
      <button type="button" class="shop-toggle ${featuredCollections.some(([slug]) => path === '/collections/' + slug) ? 'active' : ''}" data-action="nav-menu" aria-expanded="false" aria-controls="collection-menu">Shop by Collection ${icon('chevron')}</button>
      <div id="collection-menu" class="shop-menu collection-menu" hidden>${featuredCollections.map(([slug, label]) => `<a href="/collections/${slug}">${label} ${icon('arrow')}</a>`).join('')}</div>
    </div>` : ''}
    <a class="${path.startsWith('/journal') ? 'active' : ''}" href="/journal">Blog</a>

  </nav>`;

  const footerColumns = [
    ['Shop', [['New Arrivals', newArrivalsPath], ['All pieces', '/collections/all'], ...categories.map(([slug, name]) => [name, '/collections/' + slug]), ['Gifting', '/pages/gifting']]],
    ['Shop by Collection', featuredCollections.map(([slug, name]) => [name, '/collections/' + slug])],
    ['Atelier', [['About Us', '/pages/about'], ['Blog', '/journal'], ['Care', '/pages/care']]],
    ['Help', [
      ['FAQ', '/pages/faq'],
      ['Shipping & Delivery', '/pages/shipping'],
      ['Cancellation & Refunds', '/pages/refunds'],
      ['Privacy Policy', '/pages/privacy'],
      ['Terms & Conditions', '/pages/terms'],
      ['Contact', '/pages/contact'],
      ['Account', '/account']
    ]]
  ];
  footer.innerHTML = `<div class="wrap footer-grid">
    ${footerColumns.map(([title, links]) => `<div><p class="eyebrow">${title}</p><ul>
      ${links.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join('')}
    </ul></div>`).join('')}</div>`;
}

function heading(title, eyebrow, right = '') {
  return `<div class="section-heading reveal"><div><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></div>${right}</div>`;
}

function productCard(product) {
  const saved = state.wishlist.has(product.slug);
  const name = escapeHtml(product.name);
  return `<article class="product-card">
    <div class="product-card-image">
      <a href="${pathFor(product.slug)}" aria-label="${name}"><img src="${escapeHtml(product.image)}" alt="${name}" loading="lazy" width="500" height="625"></a>
      <button type="button" class="icon-button product-save" data-action="wishlist" data-slug="${product.slug}" aria-label="${saved ? 'Remove from' : 'Add to'} wishlist" aria-pressed="${saved}">${icon('heart')}</button>
    </div>
    <a class="product-card-name" href="${pathFor(product.slug)}">${name}</a>
    <p class="product-card-price">${priceLine(product)}</p>
  </article>`;
}

function priceLine(product) {
  return price(product.price) + (product.mrp > product.price ? ` <s>${price(product.mrp)}</s>` : '');
}

function productGrid(items) {
  return `<div class="product-grid">${items.map(productCard).join('')}</div>`;
}

function tileCarousel(tiles, label, id, twoRows = false) {
  return `<div class="tile-carousel">
    <div class="tile-carousel-track${twoRows ? ' tile-carousel-two-rows' : ''}" id="${id}" role="region" aria-label="${label} tiles" tabindex="0">${tiles.join('')}</div>
    <div class="tile-carousel-controls">
      <button type="button" class="icon-button" data-action="toggle-carousel" aria-label="Pause ${label} auto-scroll" aria-controls="${id}">${icon('pause')}</button>
      <button type="button" class="icon-button" data-action="scroll-tiles" data-change="-1" aria-label="Previous ${label} tiles" aria-controls="${id}">${icon('previous')}</button>
      <button type="button" class="icon-button" data-action="scroll-tiles" data-change="1" aria-label="Next ${label} tiles" aria-controls="${id}">${icon('next')}</button>
    </div>
  </div>`;
}

function scrollTileColumn(track, direction) {
  const card = track.firstElementChild;
  const end = track.scrollWidth - track.clientWidth;
  if (!card || end <= 1) return;
  if (direction > 0 && track.scrollLeft >= end - 1) {
    track.scrollTo({ left: 0, behavior: 'instant' });
  } else if (direction < 0 && track.scrollLeft <= 1) {
    track.scrollTo({ left: end, behavior: 'instant' });
  } else {
    const width = card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({ left: direction * width, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }
}

function startTileCarousels() {
  const tracks = [...main.querySelectorAll('.tile-carousel-track')];
  if (!tracks.length) return;
  carouselTimer = setInterval(() => {
    if (document.hidden || reducedMotion.matches || document.querySelector('dialog[open]')) return;
    for (const track of tracks) {
      const { top, bottom } = track.getBoundingClientRect();
      if (top < window.innerHeight && bottom > 0 && !track.dataset.paused &&
          !track.closest('.tile-carousel').matches(':hover') && !track.matches(':focus-within')) {
        scrollTileColumn(track, 1);
      }
    }
  }, 5000);
}

function categoryTile(slug, title, artwork, subtitle = '') {
  return `<a class="category-tile" href="/collections/${slug}"><img src="${escapeHtml(artwork)}" alt="" loading="lazy" width="400" height="500"><span>${title}</span>${subtitle ? `<small class="eyebrow">${subtitle}</small>` : ''}</a>`;
}

function collectionTile(slug, title) {
  const featured = products.find(product => collectionMembership[slug]?.has(product.sku));
  return categoryTile(slug, title, featured?.image || categoryArt('rings'));
}

function categoryTiles() {
  return tileCarousel([
    ...categories.map(([slug, title, subtitle]) => categoryTile(slug, title, categoryArt(slug), subtitle)),
    ...categoryCollections.map(([slug, title]) => collectionTile(slug, title))
  ], 'Shop by Category', 'category-track');
}

function collectionTiles() {
  if (!featuredCollections.length) return '';
  return `<section class="wrap section" aria-label="Curated collections">
    ${heading(escapeHtml(homeCopy.sections.collectionsTitle), escapeHtml(homeCopy.sections.collectionsEyebrow))}
    <div class="category-grid">${featuredCollections.map(([slug, title]) => collectionTile(slug, title)).join('')}</div>
  </section>`;
}

function faqList() {
  return `<div class="faq-list">${liveFaqs.map(([question, answer]) => `
    <details><summary>${escapeHtml(question)}${icon('chevron')}</summary><div class="faq-answer">${answer.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div></details>`).join('')}</div>`;
}

function campaign() {
  const firstCut = cuts[0] || {};
  const campaignLabel = escapeHtml(homeCopy.campaignLabel || 'Dazzling Darlings · Campaign 01');
  const disclaimer = homeCopy.campaignDisclaimer ? `<p class="eyebrow campaign-disclaimer">${escapeHtml(homeCopy.campaignDisclaimer)}</p>` : '';
  return `<section class="campaign" aria-label="Campaign" aria-roledescription="carousel">
    <div class="campaign-inner">
      <div class="campaign-stage">
        ${cuts.map((cut, i) => `<figure class="campaign-cut cut-${i}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${cuts.length}: ${escapeHtml(cut.name)}" aria-hidden="true">
          <img src="${escapeHtml(image(cut.image))}" alt="${escapeHtml(cut.alt || cut.name)}" width="${cut.width || 1080}" height="${cut.height || 1350}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
          ${i === 0 ? `<p class="eyebrow image-eyebrow">${campaignLabel}</p>` + linkButton('Shop Earrings ' + icon('arrow'), '/collections/earrings', 'hero-earrings eyebrow') : ''}
        </figure>`).join('')}
        <div class="viewfinder" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <div class="campaign-arrows">
          ${iconButton('previous', 'Previous campaign cut', 'previous')}
          ${iconButton('next', 'Next campaign cut', 'next')}
        </div>
        ${disclaimer}
      </div>
      <div class="campaign-copy">
        <div class="campaign-meta eyebrow"><span>${campaignLabel}</span><span data-cut-number></span></div>
        <div class="campaign-body">
          <p class="campaign-tag" data-cut-tag></p>
          <h1><span class="sr-only">${escapeHtml((firstCut.line || '') + ' ' + (firstCut.accent || ''))}</span><span class="campaign-lines" aria-hidden="true"></span></h1>
          <p class="campaign-description" data-cut-desc>${escapeHtml(firstCut.description || homeCopy.defaultDescription)}</p>
          <a class="button button-white" data-cut-cta href="${escapeHtml(firstCut.ctaHref || homeCopy.defaultCtaHref)}">${escapeHtml(firstCut.ctaText || homeCopy.defaultCtaText)} ${icon('arrow')}</a>
        </div>
        <div class="campaign-controls">
          <ol aria-label="Choose campaign cut">${cuts.map((cut, i) => `
            <li><button type="button" class="eyebrow cut-button" data-action="cut" data-index="${i}" aria-label="Show cut ${i + 1}: ${escapeHtml(cut.name)}"><span class="cut-track"><i></i></span>0${i + 1} ${escapeHtml(cut.name)}</button></li>`).join('')}</ol>
          ${iconButton('motion', 'Pause campaign', 'pause')}
        </div>
      </div>
    </div>
  </section>
  <div class="ticker"><div>${Array.from({ length: 4 }, (_, i) => `<span ${i ? 'aria-hidden="true"' : ''}>${escapeHtml(homeCopy.tickerText)} <b>/</b></span>`).join('')}</div></div>`;
}

function eventsSection() {
  const entries = homeCopy.events || defaultHomeCopy.events;
  return `<section class="events-section" aria-label="Dazzling IRL"><div class="wrap">${heading(escapeHtml(homeCopy.sections.eventsTitle), escapeHtml(homeCopy.sections.eventsEyebrow))}
    <div class="event-grid">${entries.map((ev, index) => `
      <figure class="event-card ${index === entries.length - 1 ? 'event-follow-up' : ''} reveal"><img src="${escapeHtml(image(ev.image))}" alt="${escapeHtml(ev.alt || ev.title)}" loading="lazy">
        <figcaption><p class="eyebrow">${escapeHtml(ev.date || '')}</p><h3>${escapeHtml(ev.title || '')}</h3><p>${escapeHtml(ev.venue || '')}</p></figcaption>
      </figure>`).join('')}</div>
  </div></section>`;
}

function reviewList() {
  const stored = load('reviews', []);
  const reviews = Array.isArray(liveReviews) ? liveReviews : (Array.isArray(stored) ? stored : []);
  if (!reviews.length) {
    return '<div class="reviews-empty"><p>No reviews yet.</p><button type="button" class="button button-white" data-action="review">Write the first review</button></div>';
  }
  return `<div class="review-grid">${reviews.map(review => `<article>
    <p class="review-stars" aria-label="${Number(review.rating)} out of 5 stars">${'★'.repeat(Math.min(5, Math.max(0, Number(review.rating))))}</p>
    <p>${escapeHtml(review.message)}</p><p class="eyebrow">${escapeHtml(review.name)}${review.verified ? '' : ' · Saved on device'}</p>
  </article>`).join('')}</div>`;
}

function getManualNewArrivalsSet() {
  const set = collectionMembership['new-arrivals'];
  return set && set.size > 0 ? set : null;
}

function home() {
  const manualArrivalsSet = getManualNewArrivalsSet();
  let arrivals;
  if (manualArrivalsSet) {
    arrivals = products.filter(product => manualArrivalsSet.has(product.sku)).slice(0, 10);
  } else {
    const shownArrivals = new Set(homeFeatured.map(product => product.slug));
    arrivals = [...homeFeatured, ...newPieces.filter(product => !shownArrivals.has(product.slug))].slice(0, 10);
  }
  return `${campaign()}
    <section class="wrap section new-arrivals" aria-label="New Arrivals">
      ${heading(escapeHtml(homeCopy.sections.newArrivalsTitle), escapeHtml(homeCopy.sections.newArrivalsEyebrow))}
      ${tileCarousel(arrivals.map(productCard), 'New Arrivals', 'new-arrivals-track', true)}
      <div class="section-end">${linkButton('View all new arrivals ' + icon('arrow'), newArrivalsPath, 'eyebrow text-link')}</div>
    </section>
    <section class="wrap home-category section" aria-label="Shop by category">
      ${heading(escapeHtml(homeCopy.sections.categoryTitle), escapeHtml(homeCopy.sections.categoryEyebrow))}${categoryTiles()}
    </section>
    ${collectionTiles()}
    <section class="wrap section best-sellers" aria-label="Best Sellers">
      ${heading(escapeHtml(homeCopy.sections.bestSellersTitle), escapeHtml(homeCopy.sections.bestSellersEyebrow), linkButton('View all', '/collections/bestsellers', 'eyebrow text-link'))}
      ${tileCarousel(bestSellers.map(slug => lookup.get(slug)).filter(Boolean).map(productCard), 'Best Sellers', 'best-sellers-track', true)}
    </section>
    <section class="wrap atelier-section">
      <a class="atelier-photo reveal" href="/pages/about"><img src="${escapeHtml(image(homeCopy.atelier.image))}" alt="Portrait of a woman wearing a gold pendant" loading="lazy" width="915" height="1200"><span class="eyebrow">${escapeHtml(homeCopy.atelier.eyebrow)}</span></a>
      <div class="atelier-copy reveal"><p class="eyebrow">${escapeHtml(homeCopy.atelier.eyebrow)}</p>${icon('diamond')}
      <p>${escapeHtml(homeCopy.atelier.quote)}${homeCopy.atelier.quoteAccent ? ' <em>' + escapeHtml(homeCopy.atelier.quoteAccent) + '</em>' : ''}</p>
      ${linkButton(escapeHtml(homeCopy.atelier.ctaText), '/pages/about', 'eyebrow text-link')}</div>
    </section>
    <section class="home-reviews" aria-label="Reviews"><div class="wrap">
      ${heading(escapeHtml(homeCopy.sections.reviewsTitle), escapeHtml(homeCopy.sections.reviewsEyebrow), '<button type="button" class="button button-white" data-action="review">Write a review</button>')}
      <div id="home-review-list">${reviewList()}</div>
    </div></section>
    <section class="wrap section home-faq" aria-label="FAQs">
      ${heading(escapeHtml(homeCopy.sections.faqTitle), escapeHtml(homeCopy.sections.faqEyebrow), linkButton('All questions', '/pages/faq', 'eyebrow text-link'))}${faqList()}
    </section>
    ${eventsSection()}
    <section class="wrap newsletter-section"><div class="reveal"><p class="eyebrow">${escapeHtml(homeCopy.sections.newsletterEyebrow)}</p><p class="newsletter-title">${escapeHtml(homeCopy.sections.newsletterTitle)}</p>${newsletterForm()}</div></section>`;
}

const sortOptions = [
  ['featured', 'Featured'], ['newest', 'Newest'], ['price-asc', 'Price, low to high'],
  ['price-desc', 'Price, high to low'], ['name', 'Name, A to Z']
];

function collection(slug) {
  const params = currentRoute().searchParams;
  state.filter = {
    slug, query: params.get('q') || '', type: params.get('type') || '', finish: params.get('finish') || '',
    min: readPrice(params.get('min'), 0), max: readPrice(params.get('max'), priceCap),
    page: Math.max(1, parseInt(params.get('page'), 10) || 1),
    sort: sortOptions.some(([value]) => value === params.get('sort')) ? params.get('sort') : slug === 'new-in' ? 'newest' : 'featured'
  };
  const { query, type, finish, min, max, sort } = state.filter;
  const title = ({ all: 'Explore Our Collection', 'new-in': 'New Arrivals', bestsellers: 'Best Sellers' })[slug] || collections.get(slug) || categoryName(slug);
  const option = (value, label, current) => `<option value="${value}" ${value === current ? 'selected' : ''}>${label}</option>`;
  return `<div class="wrap collection-page">
    <nav class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/collections/all">Shop</a>${slug === 'all' ? '' : '<span>/</span><span>' + title + '</span>'}</nav>
    <h1>${title}</h1><p class="page-intro">A considered edit of artificial jewellery for women, photographed by the atelier.</p>
    <form class="filters" data-form="filters" aria-label="Filter products">
      <input name="query" type="search" aria-label="Search" placeholder="Search" value="${escapeHtml(query)}">
      <select name="type" aria-label="Type">${option('', 'All types', type)}${categories.map(([value, label]) => option(value, label, type)).join('')}</select>
      <select name="finish" aria-label="Finish">${option('', 'Any finish', finish)}${option('gold', 'Gold tone', finish)}${option('silver', 'Silver tone', finish)}</select>
      <label class="range-label"><span data-min>From ${price(min)}</span><input aria-label="Minimum price" type="range" name="min" min="0" max="${priceCap}" step="1" value="${min}"></label>
      <label class="range-label"><span data-max>To ${price(max)}</span><input aria-label="Maximum price" type="range" name="max" min="0" max="${priceCap}" step="1" value="${max}"></label>
      <select name="sort" aria-label="Sort">${sortOptions.map(([value, label]) => option(value, label, sort)).join('')}</select>
      <div class="filter-status"><span id="result-count" role="status"></span><button type="reset" class="eyebrow text-link">Reset</button></div>
    </form>
    <div id="collection-results"></div>
  </div>`;
}

function readPrice(value, fallback) {
  return value !== null && /^\d+$/.test(value) ? Math.min(priceCap, Number(value)) : fallback;
}

function results() {
  const { slug, query, type, finish, min, max, sort } = state.filter;
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const manualArrivalsSet = getManualNewArrivalsSet();
  const all = products.filter(product => {
    const belongs = slug === 'all' ||
      (slug === 'new-in' && (manualArrivalsSet ? manualArrivalsSet.has(product.sku) : (catalogImported || product.newest))) ||
      (slug === 'bestsellers' && bestSellers.includes(product.slug)) ||
      collectionMembership[slug]?.has(product.sku) || product.category === slug;
    const text = [product.name, product.description, product.finish, product.sourceCategory, product.category].join(' ').toLowerCase();
    return belongs && (!type || product.category === type) && (!finish || product.finish === finish) &&
      product.price >= min && product.price <= max && terms.every(term => text.includes(term));
  });
  if (sort === 'newest' && !catalogImported) all.sort((a, b) => Number(b.newest) - Number(a.newest));
  if (sort === 'price-asc') all.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') all.sort((a, b) => b.price - a.price);
  if (sort === 'name') all.sort((a, b) => a.name.localeCompare(b.name));
  document.querySelector('#result-count').textContent = all.length + (all.length === 1 ? ' piece' : ' pieces');
  const pages = Math.max(1, Math.ceil(all.length / pageSize));
  const page = Math.min(state.filter.page, pages);
  const start = (page - 1) * pageSize;
  const pagination = pages > 1 ? `<nav class="catalog-pagination" aria-label="Catalog pages">
    <button type="button" class="button button-outline" data-action="catalog-page" data-index="${page - 1}" ${page === 1 ? 'disabled' : ''}>Previous</button>
    <span>Page ${page} of ${pages}</span>
    <button type="button" class="button button-outline" data-action="catalog-page" data-index="${page + 1}" ${page === pages ? 'disabled' : ''}>Next</button>
  </nav>` : '';
  document.querySelector('#collection-results').innerHTML = all.length ? productGrid(all.slice(start, start + pageSize)) + pagination : `
    <div class="empty-box"><h2>No pieces found.</h2><p>Try another search or clear your filters.</p>
    <button type="button" data-action="reset-filters" class="button button-outline">Reset filters</button></div>`;
}

function productPage(product) {
  const saved = state.wishlist.has(product.slug);
  const similar = products.filter(item => item.category === product.category && item.slug !== product.slug).slice(0, 4);
  const photos = product.images || [product.image];
  const name = escapeHtml(product.name);
  const details = product.details || [];
  return `<div class="wrap product-page">
    <nav class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/collections/${product.category}">${categoryName(product.category)}</a><span>/</span><span>${name}</span></nav>
    <div class="product-detail">
      <div class="product-gallery">
        <button type="button" class="product-photo" data-action="photo" data-slug="${product.slug}" aria-label="Enlarge ${name}"><img src="${escapeHtml(photos[0])}" alt="${name}">${icon('plus')}</button>
        ${photos.length > 1 ? `<div class="photo-thumbnails" aria-label="Product photos">${photos.map((photo, index) => `<button type="button" data-action="select-photo" data-slug="${product.slug}" data-index="${index}" aria-label="Show photo ${index + 1}" aria-pressed="${index === 0}"><img src="${escapeHtml(photo)}" loading="lazy" alt=""></button>`).join('')}</div>` : ''}
      </div>
      <div class="product-info"><p class="eyebrow">${categoryName(product.category)}</p><h1>${name}</h1>
        <p class="detail-price">${priceLine(product)}</p>
        ${product.description && product.description !== product.name ? `<p class="description catalog-description">${escapeHtml(product.description)}</p>` : ''}
        ${product.finish ? `<p class="eyebrow product-finish">Finish · ${escapeHtml(product.finish)} tone</p>` : ''}
        ${details.length ? `<dl class="product-specs">${details.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}</dl>` : ''}
        ${product.reviewCount > 0 && product.rating > 0 ? `<p class="product-rating">${product.rating} / 5 · ${product.reviewCount} ${product.reviewCount === 1 ? 'review' : 'reviews'}</p>` : ''}
        <div class="product-actions">${quantityControl('product-quantity', 1, product.slug)}
          <button type="button" class="button button-wine" data-action="add-bag" data-slug="${product.slug}" ${product.inStock ? '' : 'disabled'}>${product.inStock ? 'Add to bag' : 'Sold out'}</button>
          <button type="button" class="icon-button detail-save" data-action="wishlist" data-slug="${product.slug}" aria-label="${saved ? 'Remove from' : 'Add to'} wishlist" aria-pressed="${saved}">${icon('heart')}</button>
        </div>
        <div class="faq-list">
          ${product.sizeGuide ? `<details><summary>Size guide${icon('chevron')}</summary><div class="faq-answer"><p>${escapeHtml(product.sizeGuide)}</p></div></details>` : ''}
          <details><summary>Care${icon('chevron')}</summary><div class="faq-answer"><p>Keep individual pieces in a soft pouch. See our <a href="/pages/care">care notes</a>.</p></div></details>
          <details><summary>Delivery & returns${icon('chevron')}</summary><div class="faq-answer"><p>See <a href="/pages/shipping">shipping and returns</a> for current preview information.</p></div></details>
        </div>
      </div>
    </div>
    ${similar.length ? '<section class="section">' + heading('Wear it with', 'The edit') + productGrid(similar) + '</section>' : ''}
  </div>`;
}

function quantityControl(action, count, slug) {
  return `<div class="quantity" aria-label="Quantity">
    <button type="button" data-action="${action}" data-slug="${slug}" data-change="-1" aria-label="Decrease quantity" ${action === 'product-quantity' && count === 1 ? 'disabled' : ''}>${icon('minus')}</button>
    <output aria-live="polite">${count}</output>
    <button type="button" data-action="${action}" data-slug="${slug}" data-change="1" aria-label="Increase quantity" ${count >= 99 ? 'disabled' : ''}>${icon('plus')}</button>
  </div>`;
}

function emptyState(title, text, art = 'category-rings.svg', buttonClass = 'button button-wine') {
  return `<div class="empty-state"><img src="${image(art)}" alt=""><p>${title}</p><small>${text}</small>${linkButton('Browse the edit', '/collections/all', buttonClass)}</div>`;
}

function bagItems() {
  return Object.entries(state.bag).map(([slug, count]) => {
    const product = lookup.get(slug);
    return `<article class="bag-item"><a href="${pathFor(slug)}"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}"></a>
      <div><a class="bag-product-name" href="${pathFor(slug)}">${escapeHtml(product.name)}</a><p>${price(product.price * count)}${product.inStock ? '' : ' · Sold out'}</p>
      ${quantityControl('bag-quantity', count, slug)}
      <button type="button" class="text-link remove-item" data-action="remove-bag" data-slug="${slug}">Remove</button></div></article>`;
  }).join('');
}

function renderBag() {
  bagDialog.innerHTML = `<div class="drawer-frame"><div class="drawer-heading"><p class="eyebrow">Your bag · ${bagCount()}</p>${iconButton('close', 'Close bag', 'close')}</div>
    ${bagCount() ? `<div class="bag-items">${bagItems()}</div><div class="bag-total"><div><span>Subtotal</span><strong>${price(subtotal())}</strong></div>
    ${linkButton('View bag', '/cart', 'button button-outline')}${linkButton('Checkout', '/checkout')}</div>` :
    emptyState('An empty bag, for now.', 'Begin with a single piece, or build a stack of three.', 'category-rings.svg', 'button button-black')}
  </div>`;
}

function cartPage() {
  return `<section class="wrap simple-page"><p class="eyebrow">Saved on this device</p><h1>Your bag</h1>
    ${bagCount() ? `<div class="cart-grid"><div class="bag-items">${bagItems()}</div>
    <div class="bag-total"><div><span>Subtotal</span><strong>${price(subtotal())}</strong></div>${linkButton('Checkout', '/checkout')}</div></div>` :
    emptyState('Nothing here yet.', 'Pieces you add will wait for you here.', 'category-rings.svg', 'button button-black')}</section>`;
}

function wishlistPage() {
  return `<section class="wrap simple-page"><p class="eyebrow">Saved on this device</p><h1>Wishlist</h1>
    ${state.wishlist.size ? productGrid([...state.wishlist].map(slug => lookup.get(slug))) :
    emptyState('Nothing saved, yet.', 'Save a piece you’d like to come back to.', 'category-earrings.svg')}</section>`;
}

function accountPage() {
  return `<section class="wrap simple-page account-page"><p class="eyebrow">Account</p><h1>Not connected</h1>
    <p class="page-intro">Your bag and wishlist are saved in this browser during the preview. Customer accounts and order history open when the atelier launches.</p>
    <div class="account-grid"><a href="/cart"><strong>${bagCount()}</strong><span>In your bag</span></a><a href="/wishlist"><strong>${state.wishlist.size}</strong><span>Saved pieces</span></a></div></section>`;
}

let checkoutScript;
let checkoutEndpoint;
let activeCheckout = false;
const attemptKey = 'dd-checkout-attempt';

function checkoutPage() {
  const fields = [
    ['First name', 'firstName', 'given-name', 60],
    ['Last name', 'lastName', 'family-name', 60],
    ['Email', 'email', 'email', 254, 'email'],
    ['Mobile number', 'phone', 'tel-national', 16, 'tel'],
    ['Street address', 'address', 'address-line1', 180],
    ['Apartment or landmark (optional)', 'address2', 'address-line2', 180],
    ['City', 'city', 'address-level2', 70],
    ['State or union territory', 'state', 'address-level1', 70],
    ['PIN code', 'pin', 'postal-code', 6]
  ];
  const inputs = fields.map(([label, name, autocomplete, max, type = 'text']) =>
    `<label>${label}<input name="${name}" type="${type}" autocomplete="${autocomplete}" maxlength="${max}"
      ${name === 'address2' ? '' : 'required'} ${name === 'pin' ? 'inputmode="numeric" pattern="[1-9][0-9]{5}"' : ''}></label>`).join('');
  return `<section class="wrap simple-page account-page"><p class="eyebrow">Dazzling Darlings</p><h1>Checkout</h1>
    <p class="page-intro" data-checkout-status role="status">${bagCount() ? 'Checking payment availability…' : 'Your bag is empty.'}</p>
    ${bagCount() ? `<form class="field-form" data-form="checkout" hidden>
      <fieldset data-checkout-address><legend>Delivery in India</legend>${inputs}</fieldset>
      <p>Delivery details are stored with your order and shared with Shiprocket when a shipment is created.</p>
      <p data-checkout-total></p>
      <button class="button button-black" type="submit" disabled>Continue to Razorpay</button>
    </form>` : ''}
    <p>${linkButton('Back to bag', '/cart', 'text-link eyebrow')}</p></section>`;
}

async function checkoutRequest(data) {
  const response = await fetch(checkoutEndpoint, data ? {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
  } : {});
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Checkout is temporarily unavailable.');
  return result;
}

function readAttempt() {
  try { return JSON.parse(sessionStorage.getItem(attemptKey)); } catch { return null; }
}

function saveAttempt(attempt) {
  try {
    if (attempt) sessionStorage.setItem(attemptKey, JSON.stringify(attempt));
    else sessionStorage.removeItem(attemptKey);
  } catch {
    // Checkout remains usable when browser storage is blocked.
  }
}

function currentBagItems() {
  return Object.entries(state.bag).sort(([a], [b]) => a.localeCompare(b))
    .map(([slug, quantity]) => ({ slug, quantity }));
}

function estimateShipping(pin, config) {
  if (config.shipping?.mode === 'flat' || config.shippingPaise > 0) {
    return { label: 'Standard India delivery', paise: config.shippingPaise, days: '5–7 business days' };
  }
  const clean = (pin || '').trim();
  if (!/^[1-9]\d{5}$/.test(clean)) return null;
  if (clean.startsWith('248')) return { label: 'Dehradun local', paise: 4900, days: '2–3 business days' };
  if (/^(18|19|78|79|744|68255)/.test(clean)) return { label: 'Northeast, J&K & Islands', paise: 9900, days: '5–8 business days' };
  if (/^(1[1-7]|2[0-8]|3[0-4])/.test(clean)) return { label: 'North India & NCR', paise: 6900, days: '3–5 business days' };
  return { label: 'Rest of India', paise: 7900, days: '4–6 business days' };
}

async function showCheckout() {
  const form = main.querySelector('[data-form="checkout"]');
  if (!form) return;
  const status = main.querySelector('[data-checkout-status]');
  const config = await (async () => {
    if (inFile) return {};
    const settings = await (await fetch('/runtime.json')).json();
    if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(settings.checkoutOrigin || '')) return {};
    checkoutEndpoint = settings.checkoutOrigin + '/functions/v1/checkout';
    return checkoutRequest();
  })().catch(() => ({}));
  if (!['test', 'live'].includes(config.mode)) {
    status.textContent = 'Online checkout is currently unavailable.';
    return;
  }
  form.dataset.mode = config.mode;
  form.hidden = false;
  const previous = readAttempt();
  const resumable = previous?.ready && previous.mode === config.mode && previous.bag === JSON.stringify(currentBagItems());
  form.querySelector('fieldset').hidden = Boolean(resumable);
  form.querySelector('fieldset').disabled = Boolean(resumable);
  const button = form.querySelector('button');
  button.disabled = false;
  if (resumable) button.textContent = 'Resume payment';
  status.textContent = config.mode === 'test'
    ? 'Test Mode. Use sample delivery details. No payment will be charged or shipped.'
    : 'Enter your delivery details and pay securely through Razorpay.';
  const totalEl = form.querySelector('[data-checkout-total]');
  const pinInput = form.elements.pin;
  function updateTotal() {
    const quote = estimateShipping(pinInput?.value, config);
    if (quote) {
      totalEl.textContent = 'Total ' + price(subtotal() + quote.paise / 100)
        + ' (' + price(subtotal()) + ' + ' + price(quote.paise / 100) + ' ' + quote.label + ' delivery · ' + quote.days + ')';
    } else {
      const min = (config.shipping?.minPaise ?? 4900) / 100;
      const max = (config.shipping?.maxPaise ?? 9900) / 100;
      totalEl.textContent = 'Subtotal ' + price(subtotal()) + ' + ' + price(min) + '–' + price(max)
        + ' Shiprocket delivery (enter your 6-digit PIN code to calculate)';
    }
  }
  if (resumable) {
    totalEl.textContent = 'Subtotal ' + price(subtotal()) + ' + delivery calculated for your saved PIN code';
  } else {
    updateTotal();
    pinInput?.addEventListener('input', updateTotal);
  }
}

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve();
  if (!checkoutScript) {
    checkoutScript = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = resolve;
      script.onerror = () => {
        checkoutScript = undefined;
        script.remove();
        reject(new Error('Razorpay could not load. Please try again.'));
      };
      document.head.append(script);
    });
  }
  return checkoutScript;
}

async function startCheckout(form, delivery) {
  const status = main.querySelector('[data-checkout-status]');
  const button = form.querySelector('button');
  if (activeCheckout || button.disabled || !form.dataset.mode) return;
  activeCheckout = true;
  button.disabled = true;
  status.textContent = 'Preparing your order…';
  const items = currentBagItems();
  const bag = JSON.stringify(items);
  const mode = form.dataset.mode;
  const previous = readAttempt();
  const attempt = previous?.mode === mode && previous.bag === bag
    ? previous : { mode, bag, token: crypto.randomUUID(), ready: false };
  saveAttempt(attempt);

  function unlock() {
    activeCheckout = false;
    button.disabled = false;
  }

  function displayPayment(result) {
    if (!result.captured) {
      status.textContent = 'Payment has yet to be confirmed. Resume checkout to check again.';
      return;
    }
    saveAttempt(null);
    button.hidden = true;
    status.textContent = 'Payment confirmed. Order reference ' + result.reference + '.';
    if (mode === 'live') {
      for (const { slug, quantity } of items) {
        updateBag(slug, (state.bag[slug] || 0) - quantity);
      }
    }
  }

  async function confirm(action, payment = {}) {
    try {
      displayPayment(await checkoutRequest({
        action, attempt: attempt.token, paymentId: payment.razorpay_payment_id,
        signature: payment.razorpay_signature
      }));
    } catch (error) {
      status.textContent = error.message;
    } finally {
      unlock();
    }
  }

  try {
    await loadRazorpay();
    const order = await checkoutRequest(attempt.ready
      ? { action: 'resume', attempt: attempt.token }
      : { action: 'start', attempt: attempt.token, items, delivery });
    if (order.captured) {
      displayPayment(order);
      unlock();
      return;
    }
    attempt.ready = true;
    attempt.prefill = attempt.prefill ?? {
      name: [delivery.firstName, delivery.lastName].map(value => value?.trim()).filter(Boolean).join(' '),
      email: delivery.email?.trim() || '',
      contact: (delivery.phone || '').trim().replace(/^\+91\s*/, '').replace(/[ -]/g, '')
    };
    saveAttempt(attempt);
    form.querySelector('fieldset').disabled = true;
    form.querySelector('fieldset').hidden = true;
    button.textContent = 'Resume payment';
    form.querySelector('[data-checkout-total]').textContent = 'Order total ' + price(order.amount / 100);
    let verifying = false;
    new window.Razorpay({
      key: order.key, order_id: order.orderId, amount: order.amount, currency: order.currency,
      name: 'Dazzling Darlings', description: mode === 'test' ? 'Test payment' : 'Online order',
      prefill: attempt.prefill,
      theme: { color: '#201a1b' },
      handler(payment) {
        verifying = true;
        status.textContent = 'Confirming payment…';
        void confirm('verify', payment);
      },
      modal: { ondismiss() { if (!verifying) void confirm('status'); } }
    }).open();
  } catch (error) {
    status.textContent = error.message;
    unlock();
  }
}

function policyPage(page, slug) {
  const policyNav = [
    ['privacy', 'Privacy Policy'],
    ['terms', 'Terms & Conditions'],
    ['shipping', 'Shipping & Delivery'],
    ['refunds', 'Cancellation & Refunds']
  ];
  const renderBlock = block => {
    if (typeof block === 'string') return `<p>${block}</p>`;
    let out = '';
    if (block.subheading) out += `<h3 class="policy-subhead">${block.subheading}</h3>`;
    if (block.text) out += `<p>${block.text}</p>`;
    if (block.list) out += `<ul class="policy-list">${block.list.map(item => `<li>${item}</li>`).join('')}</ul>`;
    if (block.ordered) out += `<ol class="policy-list policy-list-ordered">${block.ordered.map(item => `<li>${item}</li>`).join('')}</ol>`;
    return out;
  };
  const contactCard = note => `<div class="policy-contact-card">
    <dl>
      <div><dt>Business</dt><dd>Dazzling Darlingss</dd></div>
      <div><dt>Website</dt><dd><a href="https://dazzlingdarlingss.com" class="policy-inline-link">https://dazzlingdarlingss.com</a></dd></div>
      <div><dt>Email</dt><dd><a href="mailto:dazzlingdarlingss.customercare@gmail.com" class="policy-inline-link">dazzlingdarlingss.customercare@gmail.com</a></dd></div>
      <div><dt>Location</dt><dd>Dehradun, Uttarakhand, India</dd></div>
      <div><dt>Support Form</dt><dd><a href="/pages/contact" class="policy-inline-link">Write to Customer Care →</a></dd></div>
    </dl>
    ${note ? `<p class="policy-contact-note">${note}</p>` : ''}
  </div>`;
  return `<article class="wrap policy-page">
    <header class="policy-header">
      <p class="eyebrow">${page.label}</p>
      <h1>${page.title}</h1>
      <div class="policy-meta">
        <span><strong>Dazzling Darlingss</strong></span>
        <span>Website: <a href="https://dazzlingdarlingss.com" class="policy-inline-link">dazzlingdarlingss.com</a></span>
        <span>Effective Date: ${page.effectiveDate || '12 December 2026'}</span>
      </div>
      <nav class="policy-switcher" aria-label="Store policies">
        ${policyNav.map(([key, label]) => `<a class="policy-pill ${key === slug ? 'is-active' : ''}" href="/pages/${key}">${label}</a>`).join('')}
      </nav>
    </header>
    <div class="policy-layout">
      <aside class="policy-rail" aria-label="On this page">
        <p class="eyebrow">Contents</p>
        <ol class="policy-toc">
          ${page.sections.map((section, idx) => `<li><a href="#policy-sec-${idx + 1}">${section.heading}</a></li>`).join('')}
        </ol>
      </aside>
      <div class="policy-body">
        ${page.definitions ? `<dl class="policy-summary-grid">${page.definitions.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>` : ''}
        ${page.sections.map((section, idx) => `<section class="policy-section" id="policy-sec-${idx + 1}">
          <h2>${section.heading}</h2>
          ${(section.blocks || []).map(renderBlock).join('')}
          ${section.contactNote ? contactCard(section.contactNote) : ''}
        </section>`).join('')}
        ${page.signoff ? `<p class="policy-signoff">${page.signoff}</p>` : ''}
      </div>
    </div>
  </article>`;
}

function infoPage(page, slug) {
  if (Array.isArray(page.sections)) return policyPage(page, slug);
  const form = `<form data-form="contact" class="field-form"><label>Name<input name="name" autocomplete="name" required maxlength="120"></label>
    <label>Email<input name="email" type="email" autocomplete="email" required maxlength="254"></label>
    <label>Message<textarea name="message" required maxlength="3000" rows="5"></textarea></label><button type="submit" class="button button-black">Send message</button></form>`;
  return `<article class="wrap info-page info-page-${slug}${slug === 'about' && page.boldAll === false ? ' about-regular' : ''}"><p class="eyebrow">${escapeHtml(page.label)}</p><h1>${escapeHtml(page.title)}</h1><div class="info-grid">
    <figure class="study"><img src="${escapeHtml(image(page.image))}" alt="${escapeHtml(page.imageAlt || '')}"><figcaption class="eyebrow">${escapeHtml(page.caption || 'Editorial image · illustrative')}</figcaption></figure>
    <div class="prose">${(page.paragraphs || []).map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}
    ${page.definitions ? '<dl>' + page.definitions.map(item => {
      const [label, value] = Array.isArray(item) ? item : [item, 'Awaiting confirmation'];
      return `<div><dt>${label}</dt><dd>${value}</dd></div>`;
    }).join('') + '</dl>' : ''}
    ${slug === 'faq' ? faqList() : ''}
    ${slug === 'contact' ? form : ''}
    ${slug === 'gifting' ? '<div class="inline-links">' + linkButton('Browse the edit', '/collections/all') + linkButton('Read the gifting note', '/journal/a-gift-that-fits', 'eyebrow text-link') + '</div>' : ''}
    </div></div></article>`;
}

function journalPage() {
  return `<section class="wrap journal-page"><p class="eyebrow">${escapeHtml(blogMeta.eyebrow)}</p><h1>${escapeHtml(blogMeta.title)}</h1>
    <div class="journal-grid">${liveArticles.map((article, i) => `<a class="journal-card ${i === 0 ? 'journal-lead' : ''}" href="/journal/${encodeURIComponent(article.slug)}">
      <img src="${escapeHtml(image(article.image))}" alt="" width="764" height="508">
      <div><p class="eyebrow">${escapeHtml(article.label)}</p><h2>${escapeHtml(article.title)}</h2><p>${escapeHtml(article.intro)}</p>
      ${i === 0 ? '<span class="eyebrow text-link">Read ' + icon('arrow') + '</span>' : ''}</div></a>`).join('')}</div></section>`;
}

function articlePage(article) {
  const next = liveArticles[(liveArticles.indexOf(article) + 1) % liveArticles.length];
  return `<article class="wrap article-page"><p class="eyebrow"><a href="/journal">Blog</a> / ${escapeHtml(article.label)}</p>
    <h1>${escapeHtml(article.title)}</h1><p class="page-intro">${escapeHtml(article.intro)}</p>
    <div class="info-grid"><figure class="study"><img src="${escapeHtml(image(article.image))}" alt=""><figcaption class="eyebrow">Editorial image · illustrative</figcaption></figure>
    <div class="prose">${article.paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}
    ${next && next !== article ? `<a class="next-article" href="/journal/${encodeURIComponent(next.slug)}"><span class="eyebrow">Next note</span><strong>${escapeHtml(next.title)}</strong></a>` : ''}</div></div></article>`;
}

function notFound() {
  return `<section class="wrap simple-page"><p class="eyebrow">404</p><h1>Off the beaten path.</h1>
    <p class="page-intro">We couldn’t find this page.</p>${linkButton('Back to the atelier', '/')}</section>`;
}

function render({ keepScroll = false } = {}) {
  clearTimeout(state.campaignTimer);
  clearInterval(carouselTimer);
  revealObserver?.disconnect();
  state.quantity = 1;
  state.photo = 0;
  state.filter = null;
  const route = currentRoute();
  const policyAliases = {
    '/privacy-policy': '/pages/privacy',
    '/terms-and-conditions': '/pages/terms',
    '/terms': '/pages/terms',
    '/shipping-policy': '/pages/shipping',
    '/shipping-and-delivery': '/pages/shipping',
    '/cancellation-and-refund-policy': '/pages/refunds',
    '/refund-policy': '/pages/refunds'
  };
  if (route.pathname === '/collections/hot-right-now') {
    route.pathname = '/collections/trending-right-now';
    writeRoute(route, true);
  } else if (route.pathname === '/collections/new-arrivals') {
    route.pathname = '/collections/new-in';
    writeRoute(route, true);
  } else if (Object.hasOwn(policyAliases, route.pathname)) {
    route.pathname = policyAliases[route.pathname];
    writeRoute(route, true);
  }
  renderShell();
  const [area, slug] = currentRoute().pathname.split('/').filter(Boolean);
  let markup;
  let title;
  if (!area) {
    state.cut = 0;
    markup = home();
  } else if (area === 'collections' && ['all', 'new-in', 'bestsellers', ...categories.map(category => category[0]), ...collections.keys()].includes(slug)) {
    markup = collection(slug);
  } else if (area === 'products' && lookup.has(slug)) {
    markup = productPage(lookup.get(slug));
  } else if (area === 'pages' && Object.hasOwn(pages, slug)) {
    markup = infoPage(pages[slug], slug);
  } else if (area === 'journal') {
    const article = liveArticles.find(item => item.slug === slug);
    markup = slug ? (article ? articlePage(article) : notFound()) : journalPage();
  } else if (area === 'cart') markup = cartPage();
  else if (area === 'wishlist') markup = wishlistPage();
  else if (area === 'account') markup = accountPage();
  else if (area === 'checkout') markup = checkoutPage();
  else markup = notFound();
  main.innerHTML = markup;
  if (area === 'checkout') void showCheckout();
  title = main.querySelector('h1')?.textContent;
  document.title = title && area ? title + ' · Dazzling Darlings' : 'Dazzling Darlings · Jewellery Atelier';
  if (!area) {
    setCut(0, true);
    startTileCarousels();
  }
  if (state.filter) results();
  if (!keepScroll) window.scrollTo(0, 0);
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  if (!reducedMotion.matches) main.querySelectorAll('.reveal').forEach(node => {
    node.classList.add('will-reveal');
    revealObserver.observe(node);
  });
}

function setCut(index, initial = false, preserveImage = false) {
  const campaign = main.querySelector('.campaign');
  if (!campaign) return;
  clearTimeout(state.campaignTimer);
  const previous = state.cut;
  state.cut = (index + cuts.length) % cuts.length;
  const cut = cuts[state.cut];
  if (!preserveImage) {
    campaign.querySelectorAll('.campaign-cut').forEach((frame, i) => {
      frame.classList.toggle('is-active', i === state.cut);
      frame.classList.toggle('is-prior', !initial && i === previous && i !== state.cut);
      frame.classList.toggle('is-first', initial && i === state.cut);
      frame.setAttribute('aria-hidden', String(i !== state.cut));
      frame.querySelectorAll('a').forEach(link => { link.tabIndex = i === state.cut ? 0 : -1; });
    });
    campaign.querySelector('[data-cut-number]').textContent = '0' + (state.cut + 1) + ' / 0' + cuts.length;
    campaign.querySelector('[data-cut-tag]').textContent = 'Cut 0' + (state.cut + 1) + ' · ' + cut.label;
    campaign.querySelector('.campaign-lines').innerHTML = `<span>${escapeHtml(cut.line)}</span><em>${escapeHtml(cut.accent)}</em>`;
    const descEl = campaign.querySelector('[data-cut-desc]');
    if (descEl) descEl.textContent = cut.description || homeCopy.defaultDescription;
    const ctaEl = campaign.querySelector('[data-cut-cta]');
    if (ctaEl) {
      ctaEl.href = cut.ctaHref || homeCopy.defaultCtaHref;
      ctaEl.innerHTML = escapeHtml(cut.ctaText || homeCopy.defaultCtaText) + ' ' + icon('arrow');
    }
  }
  campaign.classList.toggle('is-paused', state.paused);
  campaign.querySelectorAll('.cut-button').forEach((button, i) => {
    if (i === state.cut) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
    button.classList.toggle('is-past', i < state.cut);
    button.querySelector('.cut-track').innerHTML = '<i></i>';
  });
  const motion = campaign.querySelector('[data-action="motion"]');
  motion.setAttribute('aria-label', state.paused ? 'Play campaign' : 'Pause campaign');
  motion.setAttribute('aria-pressed', String(state.paused));
  motion.innerHTML = icon(state.paused ? 'play' : 'pause');
  if (!state.paused) state.campaignTimer = setTimeout(() => setCut(state.cut + 1), cutDuration);
}

function notify(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

function showDialog(dialog) {
  closeShopMenu();
  if (!dialog.open) dialog.showModal();
}

function closeShopMenu(restoreFocus = false) {
  for (const button of header.querySelectorAll('[data-action="nav-menu"][aria-expanded="true"]')) {
    header.querySelector('#' + button.getAttribute('aria-controls')).hidden = true;
    button.setAttribute('aria-expanded', 'false');
    if (restoreFocus) button.focus();
  }
}

function searchOverlay() {
  searchDialog.innerHTML = `<div class="search-frame"><div class="search-heading"><p class="eyebrow">Search the atelier</p>${iconButton('close', 'Close search', 'close')}</div>
    <form data-form="search" class="search-form"><input type="search" name="query" placeholder="Hoops, pearls, a gift for her..." aria-label="Search the atelier" autofocus><button type="submit" class="eyebrow">Find</button></form>
    <div class="search-suggestions">${['Cuff', 'Bangle', 'Bracelet', 'Earrings', 'Studs'].map(query => `<button type="button" data-action="suggestion" data-query="${query}">${query}</button>`).join('')}</div>
    <div id="search-preview"></div></div>`;
  showDialog(searchDialog);
}

function mobileMenu() {
  menuDialog.innerHTML = `<div class="drawer-frame">
    <div class="drawer-heading"><p class="eyebrow">Dazzling Darlings</p>${iconButton('close', 'Close menu', 'close')}</div>
    <nav class="mobile-navigation" aria-label="Navigation">
      <a href="/">Home</a><a href="/pages/about">About Us</a><a href="${newArrivalsPath}">New Arrivals</a>
      <details><summary>Shop by Category ${icon('chevron')}</summary>
        <div class="mobile-menu-links"><a href="/collections/all">View all jewellery</a>${categories.map(([slug, label]) => `<a href="/collections/${slug}">${label}</a>`).join('')}</div>
      </details>
      ${featuredCollections.length ? `<details><summary>Shop by Collection ${icon('chevron')}</summary><div class="mobile-menu-links">${featuredCollections.map(([slug, label]) => `<a href="/collections/${slug}">${label}</a>`).join('')}</div></details>` : ''}
      <a href="/journal">Blog</a><a href="/wishlist">Wishlist</a><a href="/account">Account</a>
    </nav></div>`;
  showDialog(menuDialog);
}

function reviewOverlay() {
  reviewDialog.innerHTML = `<div class="review-form-frame"><div class="drawer-heading"><h2>Write a review</h2>${iconButton('close', 'Close review', 'close')}</div>
    <form class="field-form" data-form="review"><label>Name<input name="name" required maxlength="100"></label>
    <label>Rating<select name="rating" required>${[5, 4, 3, 2, 1].map(n => `<option value="${n}">${n} ${n === 1 ? 'star' : 'stars'}</option>`).join('')}</select></label>
    <label>Review<textarea name="message" rows="4" required maxlength="1200"></textarea></label>
    <button type="submit" class="button button-wine">Submit review</button></form></div>`;
  showDialog(reviewDialog);
}

function go(url) {
  document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
  if (currentRoute().href !== url.href) writeRoute(url);
  render();
  main.focus({ preventScroll: true });
}

function searchFor(query) {
  const url = new URL('/collections/all', routeOrigin);
  if (query.trim()) url.searchParams.set('q', query.trim());
  go(url);
}

function updateFilter(form, field) {
  const data = new FormData(form);
  const min = form.elements.min;
  const max = form.elements.max;
  if (Number(min.value) > Number(max.value)) {
    if (field === 'min') max.value = min.value;
    else min.value = max.value;
  }
  Object.assign(state.filter, {
    query: String(data.get('query')), type: String(data.get('type')), finish: String(data.get('finish')),
    min: Number(min.value), max: Number(max.value), sort: String(data.get('sort')), page: 1
  });
  form.querySelector('[data-min]').textContent = 'From ' + price(state.filter.min);
  form.querySelector('[data-max]').textContent = 'To ' + price(state.filter.max);
  const params = new URLSearchParams();
  const values = { q: state.filter.query, type: state.filter.type, finish: state.filter.finish,
    min: state.filter.min || '', max: state.filter.max === priceCap ? '' : state.filter.max,
    sort: state.filter.sort === 'featured' ? '' : state.filter.sort };
  Object.entries(values).forEach(([key, value]) => { if (value !== '') params.set(key, value); });
  const url = currentRoute();
  url.search = params.toString();
  writeRoute(url, true);
  results();
}

function updateBag(slug, count) {
  const focused = document.activeElement;
  const action = focused?.dataset.action;
  const change = focused?.dataset.change;
  if (count <= 0) delete state.bag[slug];
  else state.bag[slug] = Math.min(99, count);
  save('bag', state.bag);
  if (currentRoute().pathname === '/cart') main.innerHTML = cartPage();
  const button = header.querySelector('[data-action="bag"]');
  button.querySelector('sup').textContent = bagCount();
  button.setAttribute('aria-label', 'Open bag, ' + bagCount() + ' items');
  if (bagDialog.open) renderBag();
  if (action && ['bag-quantity', 'remove-bag'].includes(action)) {
    const container = bagDialog.open ? bagDialog : main;
    const same = [...container.querySelectorAll('[data-action="' + action + '"]')].find(item => item.dataset.slug === slug && item.dataset.change === change);
    (same || container.querySelector('.bag-item button, .drawer-heading button, .empty-state a'))?.focus();
  }
}

document.addEventListener('click', event => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  const button = target.closest('button[data-action]');
  if (!target.closest('.primary-nav')) closeShopMenu();
  if (button) {
    const { action, slug, change, index, query } = button.dataset;
    if (action === 'nav-menu') {
      const menu = header.querySelector('#' + button.getAttribute('aria-controls'));
      const open = menu.hidden;
      closeShopMenu();
      menu.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
    }
    if (action === 'scroll-tiles') {
      scrollTileColumn(document.getElementById(button.getAttribute('aria-controls')), Number(change));
    }
    if (action === 'toggle-carousel') {
      const track = document.getElementById(button.getAttribute('aria-controls'));
      const paused = !track.dataset.paused;
      if (paused) track.dataset.paused = 'true';
      else delete track.dataset.paused;
      const label = track.getAttribute('aria-label').replace(/ tiles$/, '');
      button.setAttribute('aria-label', `${paused ? 'Resume' : 'Pause'} ${label} auto-scroll`);
      button.innerHTML = icon(paused ? 'play' : 'pause');
    }
    if (action === 'menu') mobileMenu();
    if (action === 'search') searchOverlay();
    if (action === 'bag') { renderBag(); showDialog(bagDialog); }
    if (action === 'review') reviewOverlay();
    if (action === 'close') button.closest('dialog').close();
    if (action === 'previous') setCut(state.cut - 1);
    if (action === 'next') setCut(state.cut + 1);
    if (action === 'cut') setCut(Number(index));
    if (action === 'motion') { state.paused = !state.paused; setCut(state.cut, false, true); }
    if (action === 'suggestion') searchFor(query);
    if (action === 'reset-filters') main.querySelector('.filters')?.reset();
    if (action === 'catalog-page' && state.filter) {
      const url = currentRoute();
      if (Number(index) === 1) url.searchParams.delete('page');
      else url.searchParams.set('page', index);
      go(url);
    }
    if (action === 'photo' && lookup.has(slug)) {
      const product = lookup.get(slug);
      photoDialog.innerHTML = iconButton('close', 'Close enlarged image', 'close') + `<img src="${escapeHtml(product.images?.[state.photo] || product.image)}" alt="${escapeHtml(product.name)}">`;
      showDialog(photoDialog);
    }
    if (action === 'select-photo' && lookup.has(slug)) {
      const gallery = button.closest('.product-gallery');
      state.photo = Number(index);
      gallery.querySelector('.product-photo img').src = lookup.get(slug).images[state.photo];
      for (const thumbnail of gallery.querySelectorAll('.photo-thumbnails button')) {
        thumbnail.setAttribute('aria-pressed', String(thumbnail === button));
      }
    }
    if (action === 'wishlist' && lookup.has(slug)) {
      const selected = !state.wishlist.has(slug);
      if (selected) state.wishlist.add(slug);
      else state.wishlist.delete(slug);
      save('wishlist', [...state.wishlist]);
      if (currentRoute().pathname === '/wishlist') main.innerHTML = wishlistPage();
      document.querySelectorAll('[data-action="wishlist"][data-slug="' + slug + '"]').forEach(toggle => {
        toggle.setAttribute('aria-pressed', String(selected));
        toggle.setAttribute('aria-label', (selected ? 'Remove from' : 'Add to') + ' wishlist');
      });
      notify(selected ? 'Saved to your wishlist.' : 'Removed from your wishlist.');
    }
    if (action === 'product-quantity') {
      state.quantity = Math.max(1, Math.min(99, state.quantity + Number(change)));
      const control = button.closest('.quantity');
      control.querySelector('output').textContent = state.quantity;
      control.querySelector('[data-change="-1"]').disabled = state.quantity === 1;
      control.querySelector('[data-change="1"]').disabled = state.quantity === 99;
    }
    if (action === 'add-bag' && lookup.get(slug)?.inStock) {
      updateBag(slug, (state.bag[slug] || 0) + state.quantity);
      renderBag();
      showDialog(bagDialog);
      notify('Added to your bag.');
    }
    if (action === 'bag-quantity' && lookup.has(slug)) updateBag(slug, (state.bag[slug] || 0) + Number(change));
    if (action === 'remove-bag' && lookup.has(slug)) updateBag(slug, 0);
    return;
  }
  if (target.matches('dialog')) target.close();
  const anchor = target.closest('a[href^="/"], a[href^="#/"]');
  if (anchor && !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    go(new URL(anchor.getAttribute('href').replace(/^#/, ''), routeOrigin));
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeShopMenu(true);
  if (event.target instanceof Element && event.target.closest('.campaign')) {
    if (event.key === 'ArrowLeft') setCut(state.cut - 1);
    if (event.key === 'ArrowRight') setCut(state.cut + 1);
  }
});

document.addEventListener('touchstart', event => {
  if (event.target instanceof Element && event.target.closest('.campaign-stage')) {
    lastTouch = [event.changedTouches[0].clientX, event.changedTouches[0].clientY];
  }
}, { passive: true });

document.addEventListener('touchend', event => {
  if (!lastTouch) return;
  const dx = event.changedTouches[0].clientX - lastTouch[0];
  const dy = event.changedTouches[0].clientY - lastTouch[1];
  lastTouch = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) setCut(state.cut + (dx < 0 ? 1 : -1));
}, { passive: true });

document.addEventListener('input', event => {
  const field = event.target;
  if (field.form?.dataset.form === 'filters') updateFilter(field.form, field.name);
  if (field.form?.dataset.form === 'search') {
    const query = field.value.trim().toLowerCase();
    const matches = query.length < 2 ? [] : products.filter(product =>
      (product.name + ' ' + product.category + ' ' + product.description).toLowerCase().includes(query)).slice(0, 4);
    document.querySelector('#search-preview').innerHTML = !query ? '' : matches.length ?
      '<div class="search-results">' + matches.map(product => `<a href="${pathFor(product.slug)}"><img src="${escapeHtml(product.image)}" alt=""><span>${escapeHtml(product.name)}</span><span>${price(product.price)}</span></a>`).join('') + '</div>' :
      '<p class="no-search-results">No matching pieces.</p>';
  }
});

document.addEventListener('reset', event => {
  if (event.target.dataset.form !== 'filters') return;
  event.preventDefault();
  writeRoute(new URL(currentRoute().pathname, routeOrigin), true);
  main.innerHTML = collection(state.filter.slug);
  results();
  main.querySelector('.filters input[type="search"]').focus({ preventScroll: true });
});

document.addEventListener('submit', async event => {
  const form = event.target;
  const type = form.dataset.form;
  if (!type) return;
  event.preventDefault();
  const values = Object.fromEntries(new FormData(form));
  if (type === 'search') { searchFor(values.query); return; }
  if (type === 'filters') return;
  if (type === 'checkout') { void startCheckout(form, values); return; }
  const key = { contact: 'messages', newsletter: 'newsletter', review: 'reviews' }[type];
  if (!key) return;
  const button = form.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  let savedRemotely = false;
  try {
    if (type === 'newsletter') {
      await supabaseRest('newsletter_subscribers?on_conflict=email', {
        method: 'POST',
        headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' },
        body: JSON.stringify({ email: (values.email || '').trim().toLowerCase() })
      });
      savedRemotely = true;
    } else if (type === 'contact') {
      await supabaseRest('contact_messages', {
        method: 'POST',
        headers: { Prefer: 'return=minimal' },
        body: JSON.stringify({ name: (values.name || '').trim(), email: (values.email || '').trim(), message: (values.message || '').trim() })
      });
      savedRemotely = true;
    } else if (type === 'review') {
      const entry = { name: (values.name || '').trim(), rating: Number(values.rating) || 5, comment: (values.message || '').trim() };
      await supabaseRest('product_reviews', {
        method: 'POST',
        headers: { Prefer: 'return=minimal' },
        body: JSON.stringify(entry)
      });
      liveReviews = [{ name: entry.name, rating: entry.rating, message: entry.comment, verified: true }, ...(liveReviews || [])];
      savedRemotely = true;
    }
  } catch {
    const existing = load(key, []);
    const records = Array.isArray(existing) ? existing : [];
    if (!save(key, [...records, values])) {
      if (button) button.disabled = false;
      notify('Could not save your entry. Please try again.');
      return;
    }
  } finally {
    if (button) button.disabled = false;
  }
  form.reset();
  if (type === 'review') {
    reviewDialog.close();
    const list = document.querySelector('#home-review-list');
    if (list) list.innerHTML = reviewList();
  }
  notify(savedRemotely
    ? { newsletter: "Thank you—you're on the list.", contact: 'Message sent. We will reply within 24–48 hours.', review: 'Thank you for your review.' }[type]
    : { newsletter: 'Email saved locally.', contact: 'Message saved locally.', review: 'Review saved locally.' }[type]);
});

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('close', () => {
    document.documentElement.classList.toggle('dialog-open', Boolean(document.querySelector('dialog[open]')));
  });
  new MutationObserver(() => {
    document.documentElement.classList.toggle('dialog-open', Boolean(document.querySelector('dialog[open]')));
  }).observe(dialog, { attributes: true, attributeFilter: ['open'] });
});

reducedMotion.addEventListener('change', event => {
  if (event.matches) {
    state.paused = true;
    setCut(state.cut, false, true);
  }
});
window.addEventListener('popstate', () => {
  document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
  render();
});
if (inFile) {
  new MutationObserver(() => {
    document.querySelectorAll('a[href^="/"]').forEach(anchor => {
      anchor.setAttribute('href', '#' + anchor.getAttribute('href'));
    });
  }).observe(document.body, { childList: true, subtree: true });
}
render({ keepScroll: true });
void hydrateFromSupabase();
