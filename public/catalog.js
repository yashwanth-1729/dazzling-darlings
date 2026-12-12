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
    label: 'Delivery & Logistics',
    title: 'Shipping & Delivery Policy',
    effectiveDate: '12 December 2026',
    signoff: 'Dazzling Darlingss — Your Order, Our Priority.',
    definitions: [
      ['Order processing', '1–2 business days'],
      ['Local (Dehradun)', '2–3 business days · ₹49'],
      ['North India & NCR', '3–5 business days · ₹69'],
      ['Rest of India', '4–7 business days · ₹79'],
      ['Northeast, J&K & Islands', '6–9 business days · ₹99']
    ],
    sections: [
      {
        heading: '1. Introduction',
        blocks: [
          'At Dazzling Darlingss, we aim to deliver your artificial jewellery and fashion accessories safely and conveniently.',
          'This policy explains our order processing, shipping, delivery charges and tracking procedures.'
        ]
      },
      {
        heading: '2. Order Processing',
        blocks: [
          'After successfully placing an order:',
          {
            list: [
              'Your order will be recorded in our system.',
              'Payment will be verified, where applicable.',
              'Products will be checked and prepared for dispatch.',
              'You will receive an order confirmation through available communication channels.'
            ]
          },
          '<strong>Order processing time:</strong> 1–2 business days.',
          'Processing time may vary during sales, promotional events and public holidays.'
        ]
      },
      {
        heading: '3. Delivery Time',
        blocks: [
          'Estimated delivery timelines depend on the destination and courier serviceability.',
          'Our estimated delivery periods are:',
          {
            list: [
              'Local deliveries (Dehradun): 2–3 business days',
              'North India &amp; NCR: 3–5 business days',
              'Other locations within India: 4–7 business days',
              'Remote or non-metro locations (Northeast, J&amp;K &amp; Islands): 6–9 business days'
            ]
          },
          'The applicable delivery estimate will be communicated during checkout or after order confirmation.',
          'These are estimates and not guaranteed delivery dates.'
        ]
      },
      {
        heading: '4. Shipping Charges',
        blocks: [
          'Shipping charges, if applicable, will be displayed during checkout before the customer completes the purchase (calculated by destination PIN code: ₹49 for Dehradun, ₹69 for North India &amp; NCR, ₹79 for Rest of India, and ₹99 for Northeast, J&amp;K &amp; Islands).',
          'Any free-shipping offer will be subject to its communicated conditions.',
          'No undisclosed shipping charges will be added after order confirmation.'
        ]
      },
      {
        heading: '5. Order Tracking',
        blocks: [
          'Once your order is dispatched, tracking information may be shared through SMS, email or other available communication channels.',
          'Customers can use the tracking details provided to check the shipment status with the relevant courier partner.'
        ]
      },
      {
        heading: '6. Delivery Address',
        blocks: [
          'Customers are responsible for providing accurate:',
          {
            list: [
              'Full name.',
              'Mobile number.',
              'House or building number.',
              'Street and locality.',
              'City and state.',
              'PIN code.'
            ]
          },
          'Please contact customer support immediately if you identify an incorrect address before dispatch.',
          'After dispatch, address changes may not be possible.'
        ]
      },
      {
        heading: '7. Delayed Deliveries',
        blocks: [
          'Although we aim to deliver orders within the estimated timeline, delays may occur due to:',
          {
            list: [
              'Courier partner disruptions.',
              'Weather conditions.',
              'Public holidays.',
              'Remote delivery locations.',
              'Transportation issues.',
              'Other unforeseen circumstances.'
            ]
          },
          'If your shipment is delayed, contact our customer support team with your order ID.',
          'Delays do not remove any applicable consumer rights.'
        ]
      },
      {
        heading: '8. Failed Delivery Attempts',
        blocks: [
          'If the courier partner cannot deliver because the customer is unavailable or the address is incomplete, another delivery attempt may be arranged according to the courier partner’s procedures.',
          'Repeated failed delivery attempts may result in the shipment being returned to the sender.',
          'Any additional shipping or reshipment arrangements will be communicated transparently and handled in accordance with applicable law.'
        ]
      },
      {
        heading: '9. Damaged or Missing Packages',
        blocks: [
          'If you receive a visibly damaged, opened or tampered package:',
          {
            list: [
              'Photograph the outer packaging.',
              'Photograph the shipping label.',
              'Record the visible damage.',
              'Contact customer support as soon as possible.'
            ]
          },
          'If an item is missing from your parcel, report it promptly with your order ID and available supporting evidence.',
          'We will investigate and provide an appropriate resolution.'
        ]
      },
      {
        heading: '10. Incorrect or Defective Products',
        blocks: [
          'If you receive an incorrect, defective or damaged product, contact us with photographs or an unboxing video if available.',
          'We will review the complaint and arrange an appropriate replacement, exchange or refund in accordance with applicable law and our Return &amp; Exchange Policy.',
          'An unboxing video may help an investigation but will not be treated as an absolute condition for exercising statutory consumer rights.'
        ]
      },
      {
        heading: '11. International Shipping',
        blocks: [
          'International shipping is available only if expressly offered during checkout.',
          'Any applicable customs duties, import taxes or additional charges will be communicated where known and handled according to the stated shipping arrangement and applicable law.'
        ]
      },
      {
        heading: '12. Contact Information',
        contactNote: 'For shipping assistance, please mention your order ID when contacting us.'
      }
    ]
  },
  contact: {
    label: 'Write to us', title: 'Contact', image: 'editorial-pearls.webp',
    paragraphs: ['Questions about a piece, a gift, or the atelier? Email dazzlingdarlingss.customercare@gmail.com or leave a message in the form below.']
  },
  privacy: {
    label: 'Data & Privacy',
    title: 'Privacy Policy',
    effectiveDate: '12 December 2026',
    signoff: 'Dazzling Darlingss — Your Privacy Matters.',
    sections: [
      {
        heading: '1. Introduction',
        blocks: [
          'Dazzling Darlingss respects your privacy and is committed to protecting the personal information of customers visiting and shopping on our website.',
          'This Privacy Policy explains how we collect, use, store, protect and share your information.'
        ]
      },
      {
        heading: '2. Information We Collect',
        blocks: [
          'We may collect:',
          {
            subheading: 'Personal details',
            list: [
              'Full name',
              'Email address',
              'Mobile number',
              'Billing and shipping address'
            ]
          },
          {
            subheading: 'Order information',
            list: [
              'Products purchased',
              'Order number',
              'Purchase history',
              'Delivery and tracking details',
              'Return and refund requests'
            ]
          },
          {
            subheading: 'Payment information',
            text: 'Payments are processed through third-party payment gateways. We do not intend to store complete card numbers, CVV codes, UPI PINs or banking passwords.'
          },
          {
            subheading: 'Technical information',
            list: [
              'IP address',
              'Browser and device details',
              'Operating system',
              'Cookies',
              'Website usage and browsing activity'
            ]
          }
        ]
      },
      {
        heading: '3. How We Use Your Information',
        blocks: [
          'We use your information to:',
          {
            list: [
              'Process and confirm orders.',
              'Verify payments.',
              'Arrange shipping and delivery.',
              'Provide customer support.',
              'Process cancellations, returns and refunds.',
              'Improve our website and shopping experience.',
              'Prevent fraudulent transactions.',
              'Send promotional communications where permitted.',
              'Comply with applicable legal requirements.'
            ]
          }
        ]
      },
      {
        heading: '4. Sharing of Information',
        blocks: [
          'We do not sell customer personal information.',
          'We may share necessary information with:',
          {
            list: [
              'Payment gateway providers.',
              'Courier and logistics companies.',
              'Website hosting providers.',
              'Analytics and technology providers.',
              'Marketing platforms, where applicable.',
              'Government or regulatory authorities when legally required.'
            ]
          }
        ]
      },
      {
        heading: '5. Cookies',
        blocks: [
          'Our website may use cookies to remember shopping cart items, improve website functionality, understand visitor behaviour and measure marketing performance.',
          'You may manage cookies through your browser settings. Where required, consent will be obtained for non-essential cookies.'
        ]
      },
      {
        heading: '6. Data Security',
        blocks: [
          'We use reasonable technical and organisational safeguards to protect customer information against unauthorized access, misuse, loss or disclosure.',
          'However, no electronic storage or internet transmission method can guarantee absolute security.'
        ]
      },
      {
        heading: '7. Data Retention',
        blocks: [
          'We retain personal information only for as long as reasonably necessary for order fulfilment, customer service, accounting, legal compliance, fraud prevention and dispute resolution.',
          'Information that is no longer required will be deleted or securely disposed of, subject to applicable legal retention requirements.'
        ]
      },
      {
        heading: '8. Your Privacy Rights',
        blocks: [
          'Subject to applicable law, you may request:',
          {
            list: [
              'Access to information about your personal data.',
              'Correction of inaccurate information.',
              'Deletion of personal information where legally permissible.',
              'Withdrawal of consent where processing is based on consent.',
              'Assistance with privacy-related complaints.'
            ]
          },
          'Requests can be submitted using the contact details below.'
        ]
      },
      {
        heading: '9. Third-Party Services',
        blocks: [
          'Our website may contain links to third-party websites and services, including payment providers and delivery partners.',
          'Their privacy practices are governed by their own policies. We encourage customers to review those policies before sharing information.'
        ]
      },
      {
        heading: '10. Marketing Communications',
        blocks: [
          'We may send product announcements, discounts, promotional offers and updates where permitted.',
          'You may opt out of promotional communications at any time. Essential order-related communications may continue.'
        ]
      },
      {
        heading: '11. Children’s Privacy',
        blocks: [
          'Our website is not intended to knowingly collect personal information from children in violation of applicable law. Where required, parental consent and appropriate safeguards will be followed.'
        ]
      },
      {
        heading: '12. Policy Updates',
        blocks: [
          'We may update this Privacy Policy when necessary. Revised versions will be published on this page with an updated effective date.'
        ]
      },
      {
        heading: '13. Contact and Privacy Complaints',
        contactNote: 'We will handle privacy requests and complaints in accordance with applicable legal requirements.'
      }
    ]
  },
  terms: {
    label: 'The Fine Print',
    title: 'Terms & Conditions',
    effectiveDate: '12 December 2026',
    signoff: 'Dazzling Darlingss — Thank You for Shopping With Us.',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        blocks: [
          'By accessing or purchasing from Dazzling Darlingss, you agree to these Terms &amp; Conditions and applicable Indian laws.',
          'If you do not agree, please discontinue using the website.'
        ]
      },
      {
        heading: '2. Products and Descriptions',
        blocks: [
          'We sell artificial jewellery, fashion jewellery and related accessories.',
          'We make reasonable efforts to display accurate product photographs, descriptions, prices and specifications.',
          'Please note:',
          {
            list: [
              'Colours may vary depending on screen settings and lighting.',
              'Minor variations in appearance may occur.',
              'Product availability may change.',
              'Product photographs are intended to represent the products accurately.'
            ]
          }
        ]
      },
      {
        heading: '3. Pricing',
        blocks: [
          'All prices are displayed in Indian Rupees (INR), unless otherwise specified.',
          'Product prices, discounts and promotional offers may change.',
          'Applicable taxes, shipping charges and other fees, if any, will be disclosed before order confirmation.',
          'If a genuine pricing or technical error occurs, we will contact the customer and arrange an appropriate resolution, including a refund where applicable.'
        ]
      },
      {
        heading: '4. Orders and Confirmation',
        blocks: [
          'Customers must provide accurate information when placing an order.',
          'An order is subject to successful payment verification and product availability.',
          'We may contact customers to verify order details when necessary.',
          'If an order cannot be fulfilled, the customer will be informed and any amount collected will be refunded as required by law.'
        ]
      },
      {
        heading: '5. Payment',
        blocks: [
          'We accept payment methods displayed during checkout.',
          'Payments may be processed by third-party payment gateway providers.',
          'Customers must use authorized payment methods and provide accurate transaction details.',
          'Dazzling Darlingss will not ask customers to disclose their UPI PIN, OTP, CVV or banking password.'
        ]
      },
      {
        heading: '6. Cancellation',
        blocks: [
          'Customers may request cancellation before dispatch, subject to the order status and applicable law.',
          'Orders already dispatched may not be eligible for ordinary cancellation, but applicable return and consumer rights will remain unaffected.',
          'Please refer to our <a href="/pages/refunds" class="policy-inline-link">Cancellation &amp; Refund Policy</a>.'
        ]
      },
      {
        heading: '7. Shipping and Delivery',
        blocks: [
          'Delivery estimates, shipping fees and serviceability information will be displayed or communicated to customers.',
          'Delivery may be affected by courier operations, weather, public holidays and other unforeseen circumstances.',
          'Please refer to our <a href="/pages/shipping" class="policy-inline-link">Shipping &amp; Delivery Policy</a>.'
        ]
      },
      {
        heading: '8. Returns and Exchanges',
        blocks: [
          'Returns and exchanges are subject to our Return &amp; Exchange Policy.',
          'Eligible defective, damaged, incorrect or otherwise legally returnable products will be handled in accordance with applicable law.',
          'Nothing in these terms removes statutory consumer rights.'
        ]
      },
      {
        heading: '9. Product Care',
        blocks: [
          'Artificial jewellery should be handled carefully.',
          'Customers are advised to avoid excessive moisture, perfumes, chemicals and rough handling and to store jewellery in a clean, dry place.',
          'Damage caused by misuse or improper care may not qualify for a voluntary return or exchange, subject to applicable consumer rights.'
        ]
      },
      {
        heading: '10. Promotional Offers',
        blocks: [
          'Discount codes and promotional campaigns may have specific eligibility conditions, validity periods and usage limits.',
          'All applicable conditions will be communicated to customers.'
        ]
      },
      {
        heading: '11. Intellectual Property',
        blocks: [
          'Website content, photographs, graphics, logos, branding, product descriptions and designs are owned by or licensed to Dazzling Darlingss, unless otherwise stated.',
          'Unauthorized reproduction, distribution or commercial use is prohibited without written permission.'
        ]
      },
      {
        heading: '12. Customer Responsibilities',
        blocks: [
          'Customers agree not to:',
          {
            list: [
              'Submit false or misleading information.',
              'Make fraudulent purchases.',
              'Attempt unauthorized access to the website.',
              'Disrupt website functionality.',
              'Upload malicious content.',
              'Use the website for unlawful activities.'
            ]
          }
        ]
      },
      {
        heading: '13. Limitation of Liability',
        blocks: [
          'To the extent permitted by applicable law, Dazzling Darlingss will not be liable for indirect losses arising from website interruptions or events beyond our reasonable control.',
          'Nothing in this section excludes liability that cannot legally be excluded under Indian law.'
        ]
      },
      {
        heading: '14. Privacy',
        blocks: [
          'Customer information is handled according to our <a href="/pages/privacy" class="policy-inline-link">Privacy Policy</a> and applicable data protection laws.'
        ]
      },
      {
        heading: '15. Third-Party Services',
        blocks: [
          'We may use third-party payment gateways, logistics providers, hosting services and other service providers.',
          'Their services may be subject to separate terms and conditions.'
        ]
      },
      {
        heading: '16. Changes to Terms',
        blocks: [
          'We may update these Terms &amp; Conditions when necessary. Changes will be published on this page with the revised effective date.'
        ]
      },
      {
        heading: '17. Governing Law',
        blocks: [
          'These terms are governed by the laws of India.',
          'Disputes will be handled by competent courts having jurisdiction under applicable law. Statutory consumer remedies remain available.'
        ]
      },
      {
        heading: '18. Contact Information',
        contactNote: 'For support regarding orders, returns, or these Terms &amp; Conditions, please contact us using the details below.'
      }
    ]
  },
  refunds: {
    label: 'Cancellations & Refunds',
    title: 'Cancellation & Refund Policy',
    effectiveDate: '12 December 2026',
    signoff: 'Dazzling Darlingss — Your Trust Matters to Us.',
    sections: [
      {
        heading: '1. Introduction',
        blocks: [
          'At Dazzling Darlingss, we want customers to have a smooth and transparent shopping experience.',
          'This policy explains how order cancellations and refunds are handled.'
        ]
      },
      {
        heading: '2. Customer-Initiated Order Cancellation',
        blocks: [
          'Customers may request cancellation before an order is dispatched.',
          'To request cancellation:',
          {
            ordered: [
              'Contact our customer support team.',
              'Provide your order ID.',
              'Request cancellation and wait for confirmation.'
            ]
          },
          'Cancellation requests are subject to the actual order status.',
          'Once an order has been dispatched, ordinary cancellation may not be possible. Eligible return rights will remain subject to our Return &amp; Exchange Policy and applicable law.'
        ]
      },
      {
        heading: '3. Cancellation by Dazzling Darlingss',
        blocks: [
          'We may cancel an order in circumstances such as:',
          {
            list: [
              'Product unavailability.',
              'Genuine pricing or listing errors.',
              'Payment verification failure.',
              'Suspected fraudulent transactions.',
              'Incomplete or unverifiable order information.',
              'Technical issues affecting order processing.'
            ]
          },
          'If payment has already been collected, an appropriate refund will be arranged.'
        ]
      },
      {
        heading: '4. Refund Eligibility',
        blocks: [
          'Refunds may be available in the following circumstances:',
          {
            list: [
              'An order is successfully cancelled.',
              'A product is unavailable after payment.',
              'A product is delivered defective or damaged.',
              'An incorrect product is delivered.',
              'A product is not as described or materially different from what was agreed.',
              'A return is approved under our Return &amp; Exchange Policy.',
              'A refund is otherwise required by applicable law.'
            ]
          }
        ]
      },
      {
        heading: '5. Refund Process',
        blocks: [
          'Once a refund is approved:',
          {
            ordered: [
              'The request will be reviewed.',
              'The refund amount will be confirmed.',
              'The refund will be initiated through the applicable payment channel.',
              'A confirmation may be shared with the customer.'
            ]
          },
          'Refunds will generally be processed through the original payment method wherever possible.'
        ]
      },
      {
        heading: '6. Refund Timeline',
        blocks: [
          'After approval, the refund will be initiated within the applicable legal timeframe.',
          'The time taken for the amount to appear in the customer’s account may depend on:',
          {
            list: [
              'The payment gateway.',
              'The issuing bank.',
              'The card network.',
              'UPI or other payment service providers.'
            ]
          },
          'Customers may contact their bank or payment provider if an initiated refund has not appeared within the communicated processing period.',
          '<strong>Business processing target:</strong> 3–5 business days after approval (and within 15 days of receiving an approved returned item).',
          'This is a business target, not a replacement for any mandatory legal deadline.'
        ]
      },
      {
        heading: '7. Payment Methods',
        blocks: [
          'Refunds will generally be issued to the original payment source.',
          'For example:',
          {
            list: [
              'Debit card payments: Original debit card account.',
              'Credit card payments: Original credit card account.',
              'UPI payments: Original linked bank account or supported refund route.',
              'Other payment methods: Applicable original payment channel.'
            ]
          },
          'Where the original payment method cannot accept a refund, an alternative lawful method may be arranged with the customer’s agreement.'
        ]
      },
      {
        heading: '8. Cash on Delivery Orders',
        blocks: [
          'For eligible Cash on Delivery orders, customers must provide the necessary refund details through an official customer support channel.',
          'We will verify the details before initiating an approved refund.',
          'Customers should never share their UPI PIN, OTP or banking password to receive a refund.'
        ]
      },
      {
        heading: '9. Shipping Charges',
        blocks: [
          'Original shipping charges and any other charges will be handled according to the reason for cancellation or return and applicable law.',
          'Where a refund is due because of our failure to fulfil the order, defective goods, incorrect goods or another legally recognized reason, applicable charges will be refunded as required by law.'
        ]
      },
      {
        heading: '10. Non-Receipt of Refund',
        blocks: [
          'If a refund has been initiated but not received:',
          {
            list: [
              'Check your original payment account.',
              'Check the refund reference or transaction ID.',
              'Contact your bank or payment provider.',
              'Contact our customer support team if further assistance is required.'
            ]
          }
        ]
      },
      {
        heading: '11. No Unfair Cancellation Charges',
        blocks: [
          'We will not impose cancellation charges contrary to applicable consumer protection requirements.'
        ]
      },
      {
        heading: '12. Contact Information',
        contactNote: 'Please include your order ID and payment reference when contacting us.'
      }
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
