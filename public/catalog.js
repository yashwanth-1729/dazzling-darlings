import { catalogSnapshot } from './imported-catalog.js';

const originalCategories = [
  ['earrings', 'Earrings', 'The finishing touch'],
  ['necklaces', 'Necklaces', 'Close to the heart'],
  ['rings', 'Rings', 'A little detail'],
  ['bracelets', 'Bracelets & Cuffs', 'Made to move'],
  ['handchains', 'Handchains', 'From wrist to hand']
];

export const sampleProducts = [
  ['gold-initial-necklace', 'Gold Initial Necklace', 'necklaces', 419, 'gold', 'A fine gold-tone chain with a personal initial pendant.', true],
  ['pink-love-huggies', 'Pink Love Huggies', 'earrings', 419, 'gold', 'Gold-tone huggies with a soft pink heart detail.', true],
  ['zirconia-clover-bangle', 'Zirconia Clover Bangle', 'bracelets', 649, 'gold', 'A sculpted bangle finished with a clover-shaped zirconia detail.', true],
  ['emerald-band', 'Date Night Emerald Band', 'rings', 499, 'gold', 'An adjustable ring with a deep green statement stone.', true],
  ['church-studs', 'Church Studs', 'earrings', 299, 'gold', 'A pair of small cross-shaped studs.', false],
  ['minimal-gold-ring', 'Minimal Gold Ring', 'rings', 149, 'gold', 'A slim, simple ring made for stacking.', false],
  ['ocean-kissed-ring', 'Ocean Kissed Ring', 'rings', 399, 'gold', 'An adjustable ring with a cool ocean-toned accent.', false],
  ['red-diamond-ring', 'Red Diamond Ring', 'rings', 289, 'gold', 'A warm red stone set against a gold-tone band.', false],
  ['shady-drop-earrings', 'Shady Drop Earrings', 'earrings', 500, 'gold', 'Drop earrings with a sculptural profile.', false],
  ['diamond-aura-set', 'Diamond Aura Set', 'necklaces', 959, 'silver', 'A coordinated set with a bright stone detail.', true],
  ['gigi-earcuffs', 'Gigi Diamond Earcuffs', 'earrings', 479, 'silver', 'A pair of stone-set earcuffs.', false],
  ['minimal-sun-ring', 'Minimal Sun Ring', 'rings', 349, 'gold', 'An adjustable ring with a small sun motif.', false],
  ['evil-eye-handchain', 'Evil Eye Handchain', 'handchains', 459, 'gold', 'A fine handchain with an evil-eye accent.', false],
  ['safrina-handchain', 'Safrina Handchain', 'handchains', 499, 'gold', 'A jewellery chain that drapes from the wrist to the hand.', false],
  ['diamond-handchain', 'Diamond Handchain', 'handchains', 559, 'gold', 'A handchain with sparkling stone details.', false],
  ['pearl-floral-handchain', 'Pearl Floral Handchain', 'handchains', 449, 'gold', 'A delicate handchain with a pearl-inspired floral detail.', false],
  ['minimal-stone-handchain', 'Minimal Stone Handchain', 'handchains', 439, 'gold', 'A fine handchain with a single stone accent.', false],
  ['zirconia-square-handchain', 'Zirconia Square Handchain', 'handchains', 549, 'gold', 'A handchain centred on a square zirconia detail.', false],
  ['alia-handchain', 'Alia Handchain', 'handchains', 559, 'gold', 'A gold-tone handchain from the atelier’s edit.', false]
].map(([slug, name, category, price, finish, description, newest]) => ({
  slug, name, category, price, finish, description, newest, inStock: true, image: '/assets/' + slug + '.webp'
}));

const sampleBestSellers = [
  'gold-initial-necklace', 'minimal-gold-ring', 'pink-love-huggies', 'zirconia-clover-bangle'
];

export const catalogImported = Boolean(catalogSnapshot);
export const products = (catalogSnapshot?.products ?? sampleProducts)
  .filter(product => product.inStock && product.category !== 'jewellery-sets');
export const categories = catalogImported ? [...originalCategories,
  ['anklets', 'Anklets', 'The finishing detail'],
  ['charms', 'Charms', 'Make it personal'],
  ['storage-boxes', 'Dreamy Jewellery Storage Boxes', 'Keep your pieces close'],
  ['premium-edit', 'Premium Edit', 'The statement pieces']
] : originalCategories;

export const curatedCollections = catalogImported ? [
  ['minimal-wear', 'Minimal Wear'],
  ['workplace-wear', 'Workplace Wear'],
  ['trending-right-now', 'Trending Right Now']
] : [];

export const collectionMembership = Object.fromEntries(Object.entries(catalogSnapshot?.collections ?? {})
  .map(([key, skus]) => [key === 'hot-right-now' ? 'trending-right-now' : key, new Set(skus)]));
export const bestSellers = catalogImported ? products.filter(product => collectionMembership.bestsellers.has(product.sku))
  .map(product => product.slug) : sampleBestSellers;

export const faqs = [
  ['Can we wear anti-tarnish jewellery daily?', [
    'Absolutely! At Dazzling Darlingss, we offer anti-tarnish jewellery in two premium materials — 304 Stainless Steel and 316 Stainless Steel, both designed for everyday wear.',
    '304 Stainless Steel: Durable, stylish and made to last for 6 months or more with proper care, while maintaining its beautiful finish.',
    '316 Stainless Steel: A more premium option, known for its enhanced durability, superior corrosion resistance and luxurious shine. It offers a longer-lasting finish, making it perfect for those who love jewellery that stays beautiful for longer.',
    'The best part? Both materials are waterproof, sweat-resistant and anti-tarnish, so you can wear your favourite pieces while showering, working out or going about your daily routine without constantly worrying about losing their shine.',
    'For the longest-lasting finish, we recommend avoiding prolonged exposure to harsh chemicals, perfumes and chlorine.'
  ]],
  ['What is delivery time?', [
    'Orders are usually dispatched within 1–2 business days and delivered within approximately 5–7 business days.',
    "While most orders are delivered within this timeframe, delivery timelines are estimates and may occasionally be affected by courier delays, weather, regional disruptions or other circumstances beyond our control. We'll always do our best to assist you if your shipment faces an unexpected delay."
  ]],
  ['How can I track my order?', [
    "Once your order is dispatched, you'll receive a tracking link via email/SMS. You can use this link to follow your shipment and view the latest delivery updates.",
    "If you haven't received your tracking details after your order has been dispatched, please email us at dazzlingdarlingss.customercare@gmail.com and our team will be happy to assist you."
  ]],
  ['How can I raise a complaint or contact customer support?', [
    'For any order related queries or complaints, please reach out to us at dazzlingdarlingss.customercare@gmail.com. Our team will get back to you within 24 to 48 hours.'
  ]],
  ['Is exchange or return possible?', [
    'Yes! We offer returns and exchanges in case of damaged products or size-related issues.',
    'All you need to do is upload a clear video of the product while submitting your return or exchange request within 24 hours of receiving your order.',
    'For Exchanges: Once we receive your original product, our shipping team will initiate the dispatch of your replacement product.',
    'For Returns: Once your return is approved and the product is received, your refund will be initiated within 15 days.'
  ]]
];

export const pages = {
  about: {
    label: 'Our story', title: 'About Us', image: 'editorial-atelier.webp',
    paragraphs: [
      'Hello! I’m <strong class="story-marker">Saina Chaudhary</strong>, the 21-year-old founder of <strong class="story-marker">DAZZLINGDARLINGSS</strong>. What started as a passion for jewellery turned into a dream of creating a brand where stylish, trendy and good-quality jewellery doesn’t have to come with an expensive price tag.',
      'From minimal everyday essentials and chic office-wear pieces to trending designs and statement-making party jewellery, we bring you styles for every mood, outfit and occasion. Whether you love keeping it subtle or going all out with your accessories, there’s always something for you!',
      'But we believe jewellery should do more than just look good. It should fit effortlessly into your lifestyle too. That’s why we bring you <strong class="story-marker">anti-tarnish jewellery</strong> that you can wear while showering, sweating, travelling or going about your everyday routine. No saving your favourite pieces for special occasions — wear them whenever, wherever!',
      'If you love jewellery that’s <strong class="story-marker">stylish, affordable and always in trend</strong>, welcome to DAZZLINGDARLINGSS — where your favourite jewellery pieces are made to keep up with you, through every situation.'
    ]
  },
  care: {
    label: 'Keeping things lovely', title: 'Care', image: 'editorial-care.webp',
    paragraphs: [
      'Product-specific care guidance is awaiting confirmation from the atelier.',
      'For most fashion jewellery, put your pieces on last and take them off first. Keep them separately in a soft pouch and wipe them with a clean, dry cloth after wear.'
    ],
    definitions: ['Base metal', 'Plating type', 'Plating thickness', 'Water exposure', 'Skin sensitivity']
  },
  gifting: {
    label: 'For someone else', title: 'Gifting', image: 'editorial-pendant.webp',
    paragraphs: [
      'When you are unsure of size, choose earrings or a necklace. Studs suit almost every wardrobe, and a fine pendant works for everyday wear. If you are pairing pieces, let one finish lead.',
      'Gift wrapping and personal notes are being planned.'
    ]
  },
  faq: { label: 'FAQ', title: 'Questions, answered', image: 'editorial-earrings.webp' },
  shipping: {
    label: 'Delivery and returns', title: 'Shipping', image: 'editorial-shipping.webp',
    paragraphs: [
      'Orders across India are usually dispatched within 1–2 business days and delivered within approximately 5–7 business days via Shiprocket. Any applicable delivery charge is shown clearly at checkout before payment.',
      'Returns and exchanges are accepted for damaged pieces or size-related issues when reported within 24 hours of delivery with a clear unboxing video. Approved refunds are initiated within 15 days of receiving the returned item. Reach us at dazzlingdarlingss.customercare@gmail.com for assistance.'
    ],
    definitions: [
      ['Dispatch & delivery', '1–2 business days dispatch · 2–8 business days via Shiprocket'],
      ['Delivery charges', 'Calculated by PIN code: ₹49 Dehradun · ₹69 North & NCR · ₹79 Rest of India · ₹99 Northeast, J&K & Islands'],
      ['Payment methods', 'Prepaid online via Razorpay (UPI, cards, netbanking, wallets)'],
      ['Returns & exchanges', 'Within 24 hours of delivery with unboxing video'],
      ['Customer care', 'dazzlingdarlingss.customercare@gmail.com (24–48 hr reply)']
    ]
  },
  contact: {
    label: 'Write to us', title: 'Contact', image: 'editorial-pearls.webp',
    paragraphs: ['Questions about a piece, a gift, or the atelier? Email dazzlingdarlingss.customercare@gmail.com or leave a message in the form below.']
  },
  privacy: {
    label: 'Your information', title: 'Privacy', image: 'editorial-bangles.webp',
    paragraphs: [
      'Your bag and wishlist are stored locally in your browser so you can pick up where you left off. When you place an order, we collect your name, contact details and India delivery address solely to process payment through Razorpay, record your order, and arrange delivery through Shiprocket.',
      'We never store your card, UPI or banking credentials on our servers—all payments are handled securely by Razorpay. To request removal of order contact data or ask a privacy question, email dazzlingdarlingss.customercare@gmail.com.'
    ]
  },
  terms: {
    label: 'The fine print', title: 'Terms', image: 'editorial-solitaire.webp',
    paragraphs: [
      'All prices on Dazzling Darlings are listed in Indian Rupees (INR). Orders are confirmed once payment is verified via Razorpay, and availability is subject to current stock.',
      'Returns and exchanges apply to damaged pieces or size issues reported with an unboxing video within 24 hours of delivery, with approved refunds processed within 15 days of return receipt. For support, write to dazzlingdarlingss.customercare@gmail.com.'
    ]
  }
};

export const articles = [
  {
    slug: 'the-rule-of-three', label: 'Styling', title: 'The rule of three', image: 'editorial-bangles.webp',
    intro: 'Why a stack of three pieces reads as intention rather than accident.',
    paragraphs: [
      'Two pieces can look like a coincidence. Three begin to look like a decision. It is the oldest trick in composition, borrowed from painters and florists, and it works just as well at the earlobe or the wrist.',
      'Start with the piece you would wear alone. Add a second that repeats its shape, finish or scale. Give the third a quality of its own. Try a sculptural hoop, a fine stud and a pearl drop.',
      'If you mix gold and silver tones, let one finish lead and use the other for a small accent.'
    ]
  },
  {
    slug: 'pearls-after-dark', label: 'Notes', title: 'Pearls, after dark', image: 'editorial-pearls.webp',
    intro: 'Taking the most traditional of materials somewhere less expected.',
    paragraphs: [
      'Pearl-inspired details bring to mind keepsakes and old portraits. Try them against a black knit or a crisp white shirt.',
      'Wear a single strand close to the collarbone or let a pearl drop hang from a plain hoop with your hair pulled back.'
    ]
  },
  {
    slug: 'a-gift-that-fits', label: 'Gifting', title: 'A gift that fits', image: 'editorial-pendant.webp',
    intro: 'Choosing jewellery for someone else, without guessing a ring size.',
    paragraphs: [
      'Earrings and necklaces are the generous choice when you are unsure of size. Studs suit almost every wardrobe, and a fine pendant can be worn daily.',
      'Think about what she usually wears on a Tuesday. Choose a piece that fits the clothes and jewellery she already reaches for.'
    ]
  },
  {
    slug: 'notes-on-care', label: 'Care', title: 'Notes on keeping things lovely', image: 'editorial-solitaire.webp',
    intro: 'General habits for fashion jewellery, while our specific guidance is finalised.',
    paragraphs: [
      'Put jewellery on after perfume and lotion, and take it off first. Store pieces separately so they do not scratch one another.',
      'Product-specific guidance will be published on the Care page once confirmed by the atelier.'
    ]
  }
];
