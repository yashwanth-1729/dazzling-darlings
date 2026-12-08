import { catalogSnapshot } from './imported-catalog.js';

const originalCategories = [
  ['earrings', 'Earrings', 'The finishing touch'],
  ['necklaces', 'Necklaces', 'Close to the heart'],
  ['bracelets', 'Bracelets & Cuffs', 'Made to move'],
  ['rings', 'Rings', 'A little detail'],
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
export const products = catalogSnapshot?.products ?? sampleProducts;
export const categories = catalogImported ? [...originalCategories,
  ['anklets', 'Anklets', 'The finishing detail'],
  ['charms', 'Charms', 'Make it personal'],
  ['storage-boxes', 'Dreamy Jewellery Storage Boxes', 'Keep your pieces close'],
  ['jewellery-sets', 'Jewellery Sets', 'Made to go together'],
  ['premium-edit', 'Premium Edit', 'The statement pieces']
] : originalCategories;

export const curatedCollections = catalogImported ? [
  ['festive-bling', 'Festive Bling – Sale'],
  ['gifts-under-999', 'Gifts Under ₹999'],
  ['minimal-wear', 'Minimal Wear'],
  ['workplace-wear', 'Workplace Wear'],
  ['hot-right-now', 'Hot Right Now']
] : [];

export const collectionMembership = Object.fromEntries(Object.entries(catalogSnapshot?.collections ?? {})
  .map(([key, skus]) => [key, new Set(skus)]));
export const bestSellers = catalogImported ? products.filter(product => collectionMembership.bestsellers.has(product.sku))
  .map(product => product.slug) : sampleBestSellers;

export const faqs = [
  ['Can I place an order today?', 'Checkout opens once payments are set up. You can build a bag and wishlist now. Both are saved on this device.'],
  ['Are the prices final?', 'Every price shown in this preview may change before launch.'],
  ['Are these photographs of the actual pieces?', 'The product galleries use the atelier’s SmartBiz photography. Campaign images and editorial illustrations are styled separately.'],
  ['What metal and finish are the pieces?', 'Materials, plating and finish details are being confirmed and will be published on each product page.'],
  ['Do you ship across India? Is cash on delivery available?', 'Shipping regions, timelines and payment methods are awaiting confirmation.'],
  ['What is your returns policy?', 'The returns policy will be published before checkout opens.'],
  ['How do I reach you?', 'Visit the contact page for information about reaching the atelier.']
];

export const pages = {
  about: {
    label: 'Our story', title: 'About the atelier', image: 'category-bracelets.svg',
    paragraphs: [
      'We think fine taste should not require a fine-jewellery budget. The atelier is built around jewellery you can wear every day, from a quiet pair of studs to a sculptural cuff.',
      'We keep the edit small. Hoops, pearls, fine chains, studs, a ring or two. Each piece is chosen to be worn often and styled many ways, alone or stacked in threes.',
      'The boutique is in preview. Product details and prices are being finalised.'
    ]
  },
  care: {
    label: 'Keeping things lovely', title: 'Care', image: 'journal-ring.svg',
    paragraphs: [
      'Product-specific care guidance is awaiting confirmation from the atelier.',
      'For most fashion jewellery, put your pieces on last and take them off first. Keep them separately in a soft pouch and wipe them with a clean, dry cloth after wear.'
    ],
    definitions: ['Base metal', 'Plating type', 'Plating thickness', 'Water exposure', 'Skin sensitivity']
  },
  gifting: {
    label: 'For someone else', title: 'Gifting', image: 'journal-necklace.svg',
    paragraphs: [
      'When you are unsure of size, choose earrings or a necklace. Studs suit almost every wardrobe, and a fine pendant works for everyday wear. If you are pairing pieces, let one finish lead.',
      'Gift wrapping and personal notes are being planned.'
    ]
  },
  faq: { label: 'FAQ', title: 'Questions, answered', image: 'category-earrings.svg' },
  shipping: {
    label: 'Delivery and returns', title: 'Shipping', image: 'category-handchains.svg',
    paragraphs: ['Delivery regions, timelines, charges and returns will be confirmed before checkout opens.'],
    definitions: ['Free shipping threshold', 'Cash on delivery', 'Returns window', 'Warranty']
  },
  contact: {
    label: 'Write to us', title: 'Contact', image: 'journal-pearls.svg',
    paragraphs: ['Questions about a piece, a gift, or the atelier? Leave a message in the form below.']
  },
  privacy: {
    label: 'Your information', title: 'Privacy', image: 'journal-hoops.svg',
    paragraphs: [
      'This reconstruction saves your bag, wishlist and preview form entries in this browser. It does not send those entries to the atelier.',
      'You can remove saved information by clearing this site’s browser data.'
    ]
  },
  terms: {
    label: 'The fine print', title: 'Terms', image: 'journal-ring.svg',
    paragraphs: [
      'This is a preview site. Products, prices and images do not constitute an offer for sale. Checkout is unavailable.',
      'The atelier will publish its terms of sale, including returns and warranty, before checkout opens.'
    ]
  }
};

export const articles = [
  {
    slug: 'the-rule-of-three', label: 'Styling', title: 'The rule of three', image: 'journal-hoops.svg',
    intro: 'Why a stack of three pieces reads as intention rather than accident.',
    paragraphs: [
      'Two pieces can look like a coincidence. Three begin to look like a decision. It is the oldest trick in composition, borrowed from painters and florists, and it works just as well at the earlobe or the wrist.',
      'Start with the piece you would wear alone. Add a second that repeats its shape, finish or scale. Give the third a quality of its own. Try a sculptural hoop, a fine stud and a pearl drop.',
      'If you mix gold and silver tones, let one finish lead and use the other for a small accent.'
    ]
  },
  {
    slug: 'pearls-after-dark', label: 'Notes', title: 'Pearls, after dark', image: 'journal-pearls.svg',
    intro: 'Taking the most traditional of materials somewhere less expected.',
    paragraphs: [
      'Pearl-inspired details bring to mind keepsakes and old portraits. Try them against a black knit or a crisp white shirt.',
      'Wear a single strand close to the collarbone or let a pearl drop hang from a plain hoop with your hair pulled back.'
    ]
  },
  {
    slug: 'a-gift-that-fits', label: 'Gifting', title: 'A gift that fits', image: 'journal-necklace.svg',
    intro: 'Choosing jewellery for someone else, without guessing a ring size.',
    paragraphs: [
      'Earrings and necklaces are the generous choice when you are unsure of size. Studs suit almost every wardrobe, and a fine pendant can be worn daily.',
      'Think about what she usually wears on a Tuesday. Choose a piece that fits the clothes and jewellery she already reaches for.'
    ]
  },
  {
    slug: 'notes-on-care', label: 'Care', title: 'Notes on keeping things lovely', image: 'journal-ring.svg',
    intro: 'General habits for fashion jewellery, while our specific guidance is finalised.',
    paragraphs: [
      'Put jewellery on after perfume and lotion, and take it off first. Store pieces separately so they do not scratch one another.',
      'Product-specific guidance will be published on the Care page once confirmed by the atelier.'
    ]
  }
];
