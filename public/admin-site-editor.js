// Beginner-friendly visual Site Editor module for Dazzling Darlings Admin Portal

export const CTA_DESTINATIONS = [
  ['/collections/all', 'All Jewellery'],
  ['/collections/new-in?sort=newest', 'New Arrivals'],
  ['/collections/earrings', 'Earrings'],
  ['/collections/necklaces', 'Necklaces'],
  ['/collections/rings', 'Rings'],
  ['/collections/bracelets', 'Bracelets & Cuffs'],
  ['/collections/handchains', 'Handchains'],
  ['/collections/anklets', 'Anklets'],
  ['/collections/premium-edit', 'Premium Edit'],
  ['/collections/bestsellers', 'Best Sellers'],
  ['/pages/about', 'About Us'],
  ['/journal', 'Blog']
];

export const DEFAULT_SITE_CONTENT = {
  home: {
    campaignLabel: 'Dazzling Darlings · Campaign 01',
    campaignDisclaimer: 'AI campaign imagery · not catalogue photography',
    defaultDescription: 'Statement cuffs, sculpted bangles and earrings with presence, chosen for women who wear their jewellery first and the outfit second.',
    defaultCtaText: 'Shop the edit',
    defaultCtaHref: '/collections/all',
    tickerText: 'Waterproof and Anti-Tarnish Gold Plated Jewellery',
    slides: [
      {
        name: 'Portrait',
        label: 'The Gold Edit',
        line: 'Made to be',
        accent: 'noticed.',
        description: 'Statement cuffs, sculpted bangles and earrings with presence, chosen for women who wear their jewellery first and the outfit second.',
        ctaText: 'Shop the edit',
        ctaHref: '/collections/all',
        image: 'campaign-portrait.webp'
      },
      {
        name: 'Ear',
        label: 'The ear',
        line: 'Styled to',
        accent: 'be you.',
        description: 'Statement cuffs, sculpted bangles and earrings with presence, chosen for women who wear their jewellery first and the outfit second.',
        ctaText: 'Shop the edit',
        ctaHref: '/collections/earrings',
        image: 'campaign-ear.webp'
      },
      {
        name: 'Wrist',
        label: 'The wrist',
        line: 'Worn bold,',
        accent: 'worn daily.',
        description: 'Statement cuffs, sculpted bangles and earrings with presence, chosen for women who wear their jewellery first and the outfit second.',
        ctaText: 'Shop the edit',
        ctaHref: '/collections/bracelets',
        image: 'campaign-wrist.webp'
      }
    ],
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
      { image: 'event-diwali-2025.webp', date: '14th–18th October 2025', title: 'Diwali Carnival', venue: 'Max Hospital Dehradun' },
      { image: 'event-diwali-2026.webp', date: '2–6 November 2026', title: 'Diwali Carnival', venue: 'Max Hospital, Dehradun' },
      { image: 'event-halloween.webp', date: '31 October 2026', title: 'Halloween Fest', venue: 'Punnya The Experiential School, Dehradun' }
    ]
  },
  about: {
    label: 'Our story',
    title: 'About Us',
    image: 'founder-saina.webp',
    caption: 'Saina Chaudhary · Founder, Dazzling Darlingss',
    boldAll: true,
    paragraphs: [
      'Hello! I’m Saina Chaudhary, the 21-year-old founder of DAZZLINGDARLINGSS. What started as a passion for jewellery turned into a dream of creating a brand where stylish, trendy and good-quality jewellery doesn’t have to come with an expensive price tag.',
      'From minimal everyday essentials and chic office-wear pieces to trending designs and statement-making party jewellery, we bring you styles for every mood, outfit and occasion. Whether you love keeping it subtle or going all out with your accessories, there’s always something for you!',
      'But we believe jewellery should do more than just look good. It should fit effortlessly into your lifestyle too. That’s why we bring you anti-tarnish jewellery that you can wear while showering, sweating, travelling or going about your everyday routine. No saving your favourite pieces for special occasions — wear them whenever, wherever!',
      'If you love jewellery that’s stylish, affordable and always in trend, welcome to DAZZLINGDARLINGSS — where your favourite jewellery pieces are made to keep up with you, through every situation.'
    ]
  },
  blog: {
    eyebrow: 'The blog',
    title: 'Notes on wearing it well',
    articles: [
      {
        slug: 'the-rule-of-three',
        label: 'Styling',
        title: 'The rule of three',
        image: 'editorial-bangles.webp',
        intro: 'Why a stack of three pieces reads as intention rather than accident.',
        paragraphs: [
          'Two pieces can look like a coincidence. Three begin to look like a decision. It is the oldest trick in composition, borrowed from painters and florists, and it works just as well at the earlobe or the wrist.',
          'Start with the piece you would wear alone. Add a second that repeats its shape, finish or scale. Give the third a quality of its own. Try a sculptural hoop, a fine stud and a pearl drop.',
          'If you mix gold and silver tones, let one finish lead and use the other for a small accent.'
        ]
      },
      {
        slug: 'pearls-after-dark',
        label: 'Notes',
        title: 'Pearls, after dark',
        image: 'editorial-pearls.webp',
        intro: 'Taking the most traditional of materials somewhere less expected.',
        paragraphs: [
          'Pearl-inspired details bring to mind keepsakes and old portraits. Try them against a black knit or a crisp white shirt.',
          'Wear a single strand close to the collarbone or let a pearl drop hang from a plain hoop with your hair pulled back.'
        ]
      },
      {
        slug: 'a-gift-that-fits',
        label: 'Gifting',
        title: 'A gift that fits',
        image: 'editorial-pendant.webp',
        intro: 'Choosing jewellery for someone else, without guessing a ring size.',
        paragraphs: [
          'Earrings and necklaces are the generous choice when you are unsure of size. Studs suit almost every wardrobe, and a fine pendant can be worn daily.',
          'Think about what she usually wears on a Tuesday. Choose a piece that fits the clothes and jewellery she already reaches for.'
        ]
      },
      {
        slug: 'notes-on-care',
        label: 'Care',
        title: 'Notes on keeping things lovely',
        image: 'editorial-solitaire.webp',
        intro: 'General habits for fashion jewellery, while our specific guidance is finalised.',
        paragraphs: [
          'Put jewellery on after perfume and lotion, and take it off first. Store pieces separately so they do not scratch one another.',
          'Product-specific guidance will be published on the Care page once confirmed by the atelier.'
        ]
      }
    ]
  },
  faqs: {
    items: [
      {
        question: 'Can we wear anti-tarnish jewellery daily?',
        answer: 'Absolutely! At Dazzling Darlingss, we offer anti-tarnish jewellery in two premium materials — 304 Stainless Steel and 316 Stainless Steel, both designed for everyday wear.\n\nOur 316 Stainless Steel (Surgical Grade) jewellery is completely waterproof and resistant to tarnishing, making it perfect for wearing in the shower, during workouts, and throughout your daily routine.\n\nOur 304 Stainless Steel jewellery is also durable and tarnish-resistant, though we recommend avoiding direct contact with harsh chemicals or perfumes to keep its shine lasting even longer.'
      },
      {
        question: 'How long does shipping take?',
        answer: 'Orders across India typically take 5–7 business days to be delivered once dispatched.\n\nPlease note that delivery times may vary slightly depending on your location and courier service availability.'
      },
      {
        question: 'How do I track my order?',
        answer: "Once your order is dispatched, you'll receive a tracking link via email/SMS. You can use this link to follow your shipment and view the latest delivery updates.\n\nIf you haven't received your tracking details after your order has been dispatched, please email us at dazzlingdarlingss.customercare@gmail.com and our team will be happy to assist you."
      },
      {
        question: 'Do you accept returns or exchanges?',
        answer: 'Yes! We offer returns and exchanges in case of damaged products or size-related issues.\n\nAll you need to do is upload a clear video of the product while submitting your return or exchange request within 24 hours of receiving your order.\n\nFor Exchanges: Once we receive your original product, our shipping team will initiate the dispatch of your replacement product.\n\nFor Returns: Once your return is approved and the product is received, your refund will be initiated within 15 days.'
      }
    ]
  },
  contact: {
    label: 'Write to us',
    title: 'Contact',
    paragraphs: [
      'Questions about a piece, a gift, or the atelier? Email dazzlingdarlingss.customercare@gmail.com or leave a message in the form below.'
    ]
  }
};

export function imgPreviewUrl(src) {
  if (!src) return '/assets/campaign-portrait.webp';
  return /^(https?:)?\//.test(src) ? src : `/assets/${src}`;
}

export function mergeSiteContent(remote = {}) {
  const def = structuredClone(DEFAULT_SITE_CONTENT);
  if (remote.home) {
    def.home = {
      ...def.home,
      ...remote.home,
      sections: { ...def.home.sections, ...(remote.home.sections || {}) },
      atelier: { ...def.home.atelier, ...(remote.home.atelier || {}) },
      slides: Array.isArray(remote.home.slides) && remote.home.slides.length ? remote.home.slides : def.home.slides,
      events: Array.isArray(remote.home.events) && remote.home.events.length ? remote.home.events : def.home.events
    };
  }
  if (remote.about) {
    def.about = {
      ...def.about,
      ...remote.about,
      paragraphs: Array.isArray(remote.about.paragraphs) && remote.about.paragraphs.length ? remote.about.paragraphs : def.about.paragraphs
    };
  }
  if (remote.blog) {
    def.blog = {
      ...def.blog,
      ...remote.blog,
      articles: Array.isArray(remote.blog.articles) && remote.blog.articles.length ? remote.blog.articles : def.blog.articles
    };
  }
  if (remote.faqs && Array.isArray(remote.faqs.items) && remote.faqs.items.length) {
    def.faqs = {
      items: remote.faqs.items.map(it => ({
        question: it.question || '',
        answer: Array.isArray(it.answer) ? it.answer.join('\n\n') : String(it.answer || '')
      }))
    };
  }
  if (remote.contact) {
    def.contact = {
      ...def.contact,
      ...remote.contact,
      paragraphs: Array.isArray(remote.contact.paragraphs) && remote.contact.paragraphs.length ? remote.contact.paragraphs : def.contact.paragraphs
    };
  }
  return def;
}

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

export function renderSiteEditorPage(siteDraft, subTab, savingKey) {
  if (!siteDraft) {
    return `<div class="empty-state">Loading website content from Supabase…</div>`;
  }
  const h = siteDraft.home;
  const a = siteDraft.about;
  const b = siteDraft.blog;
  const f = siteDraft.faqs;
  const c = siteDraft.contact;

  let body = '';

  if (subTab === 'slides') {
    body = `<div class="editor-intro-banner">
      <div>
        <strong>Homepage Sliding Cover Banners</strong>
        <p>Edit the big sliding cover photos and headlines visitors see first on your homepage. Upload a new photo or type any text — the preview card updates immediately. Click <strong>Save &amp; Publish</strong> when ready.</p>
      </div>
      <div class="editor-banner-actions">
        <a class="btn btn-sm" href="/" target="_blank" rel="noopener">Preview Homepage ↗</a>
        <button type="button" class="btn btn-sm" data-reset-section="home">Reset Defaults</button>
        <button type="button" class="btn btn-primary" data-save-section="home" ${savingKey === 'home' ? 'disabled' : ''}>${savingKey === 'home' ? 'Publishing…' : 'Save & Publish'}</button>
      </div>
    </div>

    <div class="slide-editor-list">
      ${h.slides.map((slide, i) => `
        <article class="card slide-editor-card" data-slide-card="${i}">
          <div class="slide-card-top">
            <div>
              <p class="eyebrow">Cover Slide 0${i + 1}</p>
              <h3>${esc(slide.name || `Slide ${i + 1}`)}</h3>
            </div>
            <div class="row-actions">
              ${i > 0 ? `<button type="button" class="btn btn-sm" data-slide-move="${i}" data-dir="-1">↑ Up</button>` : ''}
              ${i < h.slides.length - 1 ? `<button type="button" class="btn btn-sm" data-slide-move="${i}" data-dir="1">↓ Down</button>` : ''}
              ${h.slides.length > 1 ? `<button type="button" class="btn btn-sm btn-danger" data-slide-remove="${i}">Remove</button>` : ''}
            </div>
          </div>

          <div class="slide-editor-grid">
            <div class="slide-preview-col">
              <div class="hero-mini-preview">
                <div class="hero-mini-photo">
                  <img src="${esc(imgPreviewUrl(slide.image))}" alt="Slide ${i + 1} preview">
                </div>
                <div class="hero-mini-copy">
                  <span class="hero-mini-meta">0${i + 1} / 0${h.slides.length}</span>
                  <span class="hero-mini-tag">Cut 0${i + 1} · ${esc(slide.label || 'Featured')}</span>
                  <div class="hero-mini-title">
                    <span>${esc(slide.line || 'Your headline')}</span>
                    <em>${esc(slide.accent || 'accent.')}</em>
                  </div>
                  <p class="hero-mini-desc">${esc((slide.description || h.defaultDescription || '').slice(0, 120))}</p>
                  <span class="hero-mini-btn">${esc(slide.ctaText || 'Shop the edit')} →</span>
                </div>
              </div>
              <label class="upload-trigger-btn">
                <input type="file" accept="image/webp,image/jpeg,image/png" data-upload-target="slide" data-upload-idx="${i}" hidden>
                <span>Upload New Cover Photo</span>
              </label>
            </div>

            <div class="slide-fields-col">
              <div class="form-row-2">
                <div class="field">
                  <label>Bottom Tab Label</label>
                  <input class="input" data-slide-field="name" data-idx="${i}" value="${esc(slide.name || '')}" placeholder="e.g., Portrait">
                </div>
                <div class="field">
                  <label>Small White Badge</label>
                  <input class="input" data-slide-field="label" data-idx="${i}" value="${esc(slide.label || '')}" placeholder="e.g., The Gold Edit">
                </div>
              </div>
              <div class="form-row-2">
                <div class="field">
                  <label>Main Headline (White)</label>
                  <input class="input" data-slide-field="line" data-idx="${i}" value="${esc(slide.line || '')}" placeholder="e.g., Styled to">
                </div>
                <div class="field">
                  <label>Gold Italic Word</label>
                  <input class="input" data-slide-field="accent" data-idx="${i}" value="${esc(slide.accent || '')}" placeholder="e.g., be you.">
                </div>
              </div>
              <div class="field">
                <label>Short Description</label>
                <textarea class="textarea" style="min-height:76px" data-slide-field="description" data-idx="${i}" placeholder="Write 1–2 short lines about this collection…">${esc(slide.description ?? h.defaultDescription ?? '')}</textarea>
              </div>
              <div class="form-row-2">
                <div class="field" style="margin-bottom:0">
                  <label>Button Text</label>
                  <input class="input" data-slide-field="ctaText" data-idx="${i}" value="${esc(slide.ctaText || 'Shop the edit')}" placeholder="Shop the edit">
                </div>
                <div class="field" style="margin-bottom:0">
                  <label>Button Opens Page</label>
                  <select class="select" data-slide-field="ctaHref" data-idx="${i}">
                    ${CTA_DESTINATIONS.map(([href, label]) => `<option value="${href}" ${(slide.ctaHref || '/collections/all') === href ? 'selected' : ''}>${esc(label)}</option>`).join('')}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </article>
      `).join('')}
    </div>

    <div class="editor-footer-bar">
      <button type="button" class="btn" id="btn-add-slide">+ Add Another Slide</button>
      <button type="button" class="btn btn-primary" data-save-section="home" ${savingKey === 'home' ? 'disabled' : ''}>${savingKey === 'home' ? 'Publishing…' : 'Save & Publish Slides'}</button>
    </div>`;
  } else if (subTab === 'home-texts') {
    const s = h.sections;
    const at = h.atelier;
    body = `<div class="editor-intro-banner">
      <div>
        <strong>Homepage Texts, Ticker, Atelier Banner &amp; Events</strong>
        <p>Change any heading, scrolling announcement strip, Atelier portrait &amp; quote, or Dazzling IRL pop-up event cards on your homepage.</p>
      </div>
      <div class="editor-banner-actions">
        <a class="btn btn-sm" href="/" target="_blank" rel="noopener">Preview Homepage ↗</a>
        <button type="button" class="btn btn-sm" data-reset-section="home">Reset Defaults</button>
        <button type="button" class="btn btn-primary" data-save-section="home" ${savingKey === 'home' ? 'disabled' : ''}>${savingKey === 'home' ? 'Publishing…' : 'Save & Publish'}</button>
      </div>
    </div>

    <section class="card" style="margin-bottom:20px">
      <div class="card-head"><h2>Top Banner &amp; Scrolling Strip</h2><span>Shown right under the cover slides</span></div>
      <div class="form-row-2">
        <div class="field">
          <label>Top Campaign Label</label>
          <input class="input" data-home-field="campaignLabel" value="${esc(h.campaignLabel || '')}" placeholder="Dazzling Darlings · Campaign 01">
        </div>
        <div class="field">
          <label>Small Corner Note on Cover Photo (leave empty to hide)</label>
          <input class="input" data-home-field="campaignDisclaimer" value="${esc(h.campaignDisclaimer || '')}" placeholder="Leave blank to hide">
        </div>
      </div>
      <div class="field" style="margin-bottom:0">
        <label>Scrolling Announcement Text</label>
        <input class="input" data-home-field="tickerText" value="${esc(h.tickerText || '')}" placeholder="Waterproof and Anti-Tarnish Gold Plated Jewellery">
      </div>
    </section>

    <section class="card" style="margin-bottom:20px">
      <div class="card-head"><h2>The Atelier Story Block</h2><span>Mid-page portrait &amp; brand statement</span></div>
      <div class="about-editor-grid">
        <div class="photo-preview-col">
          <img class="editor-portrait-img" src="${esc(imgPreviewUrl(at.image))}" alt="Atelier section photo">
          <label class="upload-trigger-btn">
            <input type="file" accept="image/webp,image/jpeg,image/png" data-upload-target="atelier" hidden>
            <span>Change Atelier Photo</span>
          </label>
        </div>
        <div>
          <div class="form-row-2">
            <div class="field">
              <label>Small Top Label</label>
              <input class="input" data-atelier-field="eyebrow" value="${esc(at.eyebrow || '')}">
            </div>
            <div class="field">
              <label>Link Text</label>
              <input class="input" data-atelier-field="ctaText" value="${esc(at.ctaText || '')}">
            </div>
          </div>
          <div class="field">
            <label>Main Brand Quote</label>
            <textarea class="textarea" data-atelier-field="quote">${esc(at.quote || '')}</textarea>
          </div>
          <div class="field" style="margin-bottom:0">
            <label>Italic Highlight Ending</label>
            <input class="input" data-atelier-field="quoteAccent" value="${esc(at.quoteAccent || '')}" placeholder="more than once.">
          </div>
        </div>
      </div>
    </section>

    <section class="card" style="margin-bottom:20px">
      <div class="card-head"><h2>Homepage Section Titles</h2><span>Every section heading &amp; small subtitle</span></div>
      <div class="form-row-2">
        <div class="field"><label>New Arrivals Heading</label><input class="input" data-sec-field="newArrivalsTitle" value="${esc(s.newArrivalsTitle)}"></div>
        <div class="field"><label>New Arrivals Small Subtitle</label><input class="input" data-sec-field="newArrivalsEyebrow" value="${esc(s.newArrivalsEyebrow)}"></div>
        <div class="field"><label>Categories Heading</label><input class="input" data-sec-field="categoryTitle" value="${esc(s.categoryTitle)}"></div>
        <div class="field"><label>Categories Small Subtitle</label><input class="input" data-sec-field="categoryEyebrow" value="${esc(s.categoryEyebrow)}"></div>
        <div class="field"><label>Collections Heading</label><input class="input" data-sec-field="collectionsTitle" value="${esc(s.collectionsTitle)}"></div>
        <div class="field"><label>Collections Small Subtitle</label><input class="input" data-sec-field="collectionsEyebrow" value="${esc(s.collectionsEyebrow)}"></div>
        <div class="field"><label>Best Sellers Heading</label><input class="input" data-sec-field="bestSellersTitle" value="${esc(s.bestSellersTitle)}"></div>
        <div class="field"><label>Best Sellers Small Subtitle</label><input class="input" data-sec-field="bestSellersEyebrow" value="${esc(s.bestSellersEyebrow)}"></div>
        <div class="field"><label>Reviews Heading</label><input class="input" data-sec-field="reviewsTitle" value="${esc(s.reviewsTitle)}"></div>
        <div class="field"><label>Reviews Small Subtitle</label><input class="input" data-sec-field="reviewsEyebrow" value="${esc(s.reviewsEyebrow)}"></div>
        <div class="field"><label>FAQs Heading</label><input class="input" data-sec-field="faqTitle" value="${esc(s.faqTitle)}"></div>
        <div class="field"><label>FAQs Small Subtitle</label><input class="input" data-sec-field="faqEyebrow" value="${esc(s.faqEyebrow)}"></div>
        <div class="field"><label>Newsletter Small Label</label><input class="input" data-sec-field="newsletterEyebrow" value="${esc(s.newsletterEyebrow)}"></div>
        <div class="field"><label>Newsletter Big Headline</label><input class="input" data-sec-field="newsletterTitle" value="${esc(s.newsletterTitle)}"></div>
      </div>
    </section>

    <section class="card">
      <div class="card-head">
        <h2>Dazzling IRL · Pop-Up Events (${h.events.length})</h2>
        <button type="button" class="btn btn-sm" id="btn-add-event">+ Add Event</button>
      </div>
      <div class="form-row-2" style="margin-bottom:14px">
        <div class="field"><label>Events Section Heading</label><input class="input" data-sec-field="eventsTitle" value="${esc(s.eventsTitle)}"></div>
        <div class="field"><label>Events Section Subtitle</label><input class="input" data-sec-field="eventsEyebrow" value="${esc(s.eventsEyebrow)}"></div>
      </div>
      <div class="event-editor-grid">
        ${h.events.map((ev, i) => `
          <div class="event-editor-card">
            <img src="${esc(imgPreviewUrl(ev.image))}" alt="Event ${i + 1}">
            <label class="upload-trigger-btn" style="margin-top:8px">
              <input type="file" accept="image/webp,image/jpeg,image/png" data-upload-target="event" data-upload-idx="${i}" hidden>
              <span>Change Event Photo</span>
            </label>
            <div class="field" style="margin-top:12px"><label>Date</label><input class="input" data-event-field="date" data-idx="${i}" value="${esc(ev.date || '')}" placeholder="e.g., 14–18 Oct 2026"></div>
            <div class="field"><label>Event Name</label><input class="input" data-event-field="title" data-idx="${i}" value="${esc(ev.title || '')}" placeholder="e.g., Diwali Carnival"></div>
            <div class="field"><label>Venue / Location</label><input class="input" data-event-field="venue" data-idx="${i}" value="${esc(ev.venue || '')}" placeholder="e.g., Max Hospital, Dehradun"></div>
            ${h.events.length > 1 ? `<button type="button" class="btn btn-sm btn-danger" style="width:100%" data-event-remove="${i}">Remove Event</button>` : ''}
          </div>
        `).join('')}
      </div>
    </section>

    <div class="editor-footer-bar">
      <button type="button" class="btn" data-reset-section="home">Reset Defaults</button>
      <button type="button" class="btn btn-primary" data-save-section="home" ${savingKey === 'home' ? 'disabled' : ''}>${savingKey === 'home' ? 'Publishing…' : 'Save & Publish Homepage'}</button>
    </div>`;
  } else if (subTab === 'about') {
    body = `<div class="editor-intro-banner">
      <div>
        <strong>About Us Page Editor</strong>
        <p>Update your founder portrait, caption, page title, and brand story. Leave a blank line between paragraphs to separate them neatly.</p>
      </div>
      <div class="editor-banner-actions">
        <a class="btn btn-sm" href="/pages/about" target="_blank" rel="noopener">Preview About Us ↗</a>
        <button type="button" class="btn btn-sm" data-reset-section="about">Reset Defaults</button>
        <button type="button" class="btn btn-primary" data-save-section="about" ${savingKey === 'about' ? 'disabled' : ''}>${savingKey === 'about' ? 'Publishing…' : 'Save & Publish'}</button>
      </div>
    </div>

    <section class="card">
      <div class="about-editor-grid">
        <div class="photo-preview-col">
          <img class="editor-portrait-img" src="${esc(imgPreviewUrl(a.image))}" alt="About Us portrait">
          <label class="upload-trigger-btn">
            <input type="file" accept="image/webp,image/jpeg,image/png" data-upload-target="about" hidden>
            <span>Change Founder Photo</span>
          </label>
          <p style="margin:8px 0 0;font-size:12.5px;color:var(--muted)">Portrait photos (vertical) look best here.</p>
        </div>

        <div>
          <div class="form-row-2">
            <div class="field">
              <label>Small Top Label</label>
              <input class="input" data-about-field="label" value="${esc(a.label || '')}" placeholder="Our story">
            </div>
            <div class="field">
              <label>Page Title</label>
              <input class="input" data-about-field="title" value="${esc(a.title || '')}" placeholder="About Us">
            </div>
          </div>
          <div class="field">
            <label>Caption Under Photo</label>
            <input class="input" data-about-field="caption" value="${esc(a.caption || '')}" placeholder="Saina Chaudhary · Founder, Dazzling Darlingss">
          </div>
          <div class="field">
            <label class="checkbox-pill" style="width:fit-content">
              <input type="checkbox" id="about-bold-toggle" ${a.boldAll !== false ? 'checked' : ''}>
              <span>Make all story paragraphs bold</span>
            </label>
          </div>
          <div class="field" style="margin-bottom:0">
            <label>About Us Story (separate paragraphs with a blank line)</label>
            <textarea class="textarea" style="min-height:260px;line-height:1.65" data-about-field="paragraphs">${esc((a.paragraphs || []).join('\n\n'))}</textarea>
          </div>
        </div>
      </div>
    </section>

    <div class="editor-footer-bar">
      <button type="button" class="btn" data-reset-section="about">Reset Defaults</button>
      <button type="button" class="btn btn-primary" data-save-section="about" ${savingKey === 'about' ? 'disabled' : ''}>${savingKey === 'about' ? 'Publishing…' : 'Save & Publish About Us'}</button>
    </div>`;
  } else {
    body = `<div class="editor-intro-banner">
      <div>
        <strong>Blog Posts, FAQs &amp; Contact Intro</strong>
        <p>Write new jewellery styling posts, edit existing articles, or update your FAQs anytime.</p>
      </div>
      <div class="editor-banner-actions">
        <a class="btn btn-sm" href="/journal" target="_blank" rel="noopener">Preview Blog ↗</a>
        <button type="button" class="btn btn-primary" id="btn-add-blog">+ Write New Blog Post</button>
      </div>
    </div>

    <section class="card" style="margin-bottom:22px">
      <div class="card-head">
        <h2>Blog Articles (${b.articles.length})</h2>
        <div class="row-actions">
          <button type="button" class="btn btn-sm" data-reset-section="blog">Reset Blog</button>
          <button type="button" class="btn btn-sm btn-primary" data-save-section="blog" ${savingKey === 'blog' ? 'disabled' : ''}>${savingKey === 'blog' ? 'Saving…' : 'Save Blog'}</button>
        </div>
      </div>
      <div class="form-row-2" style="margin-bottom:18px">
        <div class="field"><label>Blog Small Top Label</label><input class="input" data-blog-meta="eyebrow" value="${esc(b.eyebrow || '')}"></div>
        <div class="field"><label>Blog Main Heading</label><input class="input" data-blog-meta="title" value="${esc(b.title || '')}"></div>
      </div>
      <div class="blog-editor-list">
        ${b.articles.map((art, i) => `
          <div class="blog-editor-row">
            <img src="${esc(imgPreviewUrl(art.image))}" alt="${esc(art.title)}">
            <div class="blog-editor-info">
              <span class="badge badge-wine">${esc(art.label || 'Blog')}</span>
              <strong>${esc(art.title)}</strong>
              <p>${esc(art.intro || '')}</p>
            </div>
            <div class="row-actions">
              <button type="button" class="btn btn-sm" data-edit-blog="${i}">Edit Post</button>
              ${b.articles.length > 1 ? `<button type="button" class="btn btn-sm btn-danger" data-delete-blog="${i}">Delete</button>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="card" style="margin-bottom:22px">
      <div class="card-head">
        <h2>Frequently Asked Questions (${f.items.length})</h2>
        <div class="row-actions">
          <button type="button" class="btn btn-sm" id="btn-add-faq">+ Add Question</button>
          <button type="button" class="btn btn-sm" data-reset-section="faqs">Reset FAQs</button>
          <button type="button" class="btn btn-sm btn-primary" data-save-section="faqs" ${savingKey === 'faqs' ? 'disabled' : ''}>${savingKey === 'faqs' ? 'Saving…' : 'Save FAQs'}</button>
        </div>
      </div>
      <div class="faq-editor-list">
        ${f.items.map((item, i) => `
          <div class="faq-editor-card">
            <div class="slide-card-top" style="margin-bottom:10px;padding-bottom:10px">
              <p class="eyebrow">Question ${i + 1}</p>
              ${f.items.length > 1 ? `<button type="button" class="btn btn-sm btn-danger" data-faq-remove="${i}">Remove</button>` : ''}
            </div>
            <div class="field">
              <label>Question</label>
              <input class="input" data-faq-field="question" data-idx="${i}" value="${esc(item.question || '')}" placeholder="e.g., How long does delivery take?">
            </div>
            <div class="field" style="margin-bottom:0">
              <label>Answer (separate paragraphs with a blank line)</label>
              <textarea class="textarea" style="min-height:96px" data-faq-field="answer" data-idx="${i}">${esc(item.answer || '')}</textarea>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="card">
      <div class="card-head">
        <h2>Contact Page Text</h2>
        <button type="button" class="btn btn-sm btn-primary" data-save-section="contact" ${savingKey === 'contact' ? 'disabled' : ''}>${savingKey === 'contact' ? 'Saving…' : 'Save Contact'}</button>
      </div>
      <div class="form-row-2">
        <div class="field"><label>Small Top Label</label><input class="input" data-contact-field="label" value="${esc(c.label || '')}"></div>
        <div class="field"><label>Page Title</label><input class="input" data-contact-field="title" value="${esc(c.title || '')}"></div>
      </div>
      <div class="field" style="margin-bottom:0">
        <label>Intro Message (shown above the contact form)</label>
        <textarea class="textarea" data-contact-field="paragraphs">${esc((c.paragraphs || []).join('\n\n'))}</textarea>
      </div>
    </section>`;
  }

  return `<div class="page-header">
    <div>
      <p class="eyebrow">Visual Content Studio</p>
      <h1>Website Editor</h1>
      <p class="sub">Edit homepage cover slides, brand copy, About Us, Blog posts, and FAQs — no coding needed.</p>
    </div>
  </div>
  <div class="sub-tabs">
    <button type="button" class="sub-tab ${subTab === 'slides' ? 'is-active' : ''}" data-content-tab="slides">Homepage Cover Slides</button>
    <button type="button" class="sub-tab ${subTab === 'home-texts' ? 'is-active' : ''}" data-content-tab="home-texts">Homepage Texts &amp; Events</button>
    <button type="button" class="sub-tab ${subTab === 'about' ? 'is-active' : ''}" data-content-tab="about">About Us</button>
    <button type="button" class="sub-tab ${subTab === 'blog-faqs' ? 'is-active' : ''}" data-content-tab="blog-faqs">Blog &amp; FAQs</button>
  </div>
  ${body}`;
}

export function renderBlogModal(modal) {
  const isEdit = modal.index !== null && modal.index !== undefined;
  const d = modal.draft;
  return `<div class="modal-backdrop" id="modal-backdrop">
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-head">
        <h2 id="modal-title">${isEdit ? 'Edit Blog Post' : 'Write New Blog Post'}</h2>
        <button type="button" class="btn btn-sm" id="modal-close">Close</button>
      </div>
      <form id="blog-form">
        <div class="about-editor-grid" style="margin-bottom:18px">
          <div class="photo-preview-col">
            <img class="editor-blog-img" src="${esc(imgPreviewUrl(d.image))}" alt="Blog cover preview">
            <label class="upload-trigger-btn">
              <input type="file" accept="image/webp,image/jpeg,image/png" data-upload-target="blog-modal" hidden>
              <span>Upload Cover Photo</span>
            </label>
          </div>
          <div>
            <div class="field">
              <label for="bf-label">Category Tag</label>
              <input id="bf-label" class="input" name="label" required value="${esc(d.label || 'Styling')}" placeholder="e.g., Styling, Gifting, Care">
            </div>
            <div class="field" style="margin-bottom:0">
              <label for="bf-title">Article Title</label>
              <input id="bf-title" class="input" name="title" required value="${esc(d.title || '')}" placeholder="e.g., How to layer gold necklaces">
            </div>
          </div>
        </div>
        <div class="field">
          <label for="bf-intro">Short Summary (shown on the Blog card)</label>
          <input id="bf-intro" class="input" name="intro" required value="${esc(d.intro || '')}" placeholder="1 crisp sentence summarizing this post">
        </div>
        <div class="field" style="margin-bottom:0">
          <label for="bf-body">Article Story (separate paragraphs with a blank line)</label>
          <textarea id="bf-body" class="textarea" name="body" required style="min-height:200px;line-height:1.65">${esc((d.paragraphs || []).join('\n\n'))}</textarea>
        </div>
        <div class="modal-foot">
          <button type="button" class="btn" id="modal-cancel">Cancel</button>
          <button type="submit" class="btn btn-primary" id="btn-save-blog">${isEdit ? 'Save & Publish Post' : 'Publish Blog Post'}</button>
        </div>
      </form>
    </div>
  </div>`;
}
