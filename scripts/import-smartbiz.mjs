import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sampleProducts as originalProducts } from '../public/catalog.js';

const origin = 'https://dazzlingdarlingss.smartbiz.in';
const output = fileURLToPath(new URL('../public/', import.meta.url));
const uuid = /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i;
const categoryKeys = new Map([
  ['2adc4a0f-8898-492c-85f8-8b33dd39d377', 'anklets'],
  ['98a97d33-b7a9-4bf4-85ad-74c111e48b96', 'bracelets'],
  ['d6670e3c-0e40-4ab1-a177-ee3b3be9988f', 'charms'],
  ['eb5dbce7-69c2-4527-8897-e7546f135d0b', 'storage-boxes'],
  ['7747b876-3c05-49c2-82a7-6e1efe959d50', 'earrings'],
  ['c61c9db3-9e29-4da2-8588-3a3aec128b9e', 'handchains'],
  ['7dc91bea-2627-4c4d-9783-c0c8d2d0cdbd', 'jewellery-sets'],
  ['9eed5f58-d22e-409a-af87-1fa9e0c5433d', 'necklaces'],
  ['ccbf8359-0bdd-47a8-87f6-e7c7fc45e767', 'premium-edit'],
  ['6c2421fd-5fb3-406e-a0ef-c92ee6e64263', 'rings']
]);

// Membership observed on the public collection pages with both stock statuses selected.
const sections = {
  'festive-bling': '13ba8107 1409621a 186bbe26 20719d7b 2472b3f5 24aabc95 2bc538d2 3cd95214 4820e34f 51a734c8 527c4e6f 66552b18 6eb4e5f0 7852ec7a 7cb7ab22 8ad9f44e 8f509c2d 91ea4919 97661d9a 9c441ee2 9ef9419d a0a1b77c aaeef04d c04ac636 cac5983b cbf0ceb5 cd9ce12b d1f650d3 d416590a d425f3b9 d6902588 e2ce216f e6c29bd6 e92f1e61 ef68a731 f0d95885 f24ce22f fcb225a0 fdd941e9',
  'gifts-under-999': '06e241a9 9ef9419d e3f35919',
  'minimal-wear': '6eb4e5f0 92b4cce3 a173bfb9 bfefc591 d425f3b9 e5247cb1 f3e822e1 fed4365b',
  'workplace-wear': '0db12561 a8571ebb cb52f3de d81e1639 df4cacbe',
  'hot-right-now': '152d0b30 23b8a01c 44eb9395 4ec27519 92b4cce3 9e3f7339 9ef9419d ad8b602f b788f1e6 ea498c7f',
  bestsellers: '10235d52 377777af 4836484e 79202100 8e17753d a4d07f04 a66ab869 c4603b04'
};
const newest = 'fc48f49d c559ab76 30277720 83016001 ab4bd435 21b4384f 06f3cf80 3abe74c2 69756d36 cc77167d 23efe332 5a620975 6c7ec899 09ab0043 e44e3c43 59cb87bf 61f12005 58b14b98 d9f95984 d20fc6cd e9cd5ac0 2c2a84d9 8146c18c 3604717e 4dac5c10 817fb1ae 3fd94d16 40ad8cba 2ebd4f5d 82438d1e e4b5b38f 8516b831 fd2d9679 5d24c1b3 11f2f4d0 247faab2 98d4f89f f9d4baf0 30bc1841 6f93b0f4 4c27b912 63e4238a 37a8f205 cff38a5a eee57d29 d18e02ed cac5983b e2ce216f';

function text(source = '') {
  const entities = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ', rsquo: '’', lsquo: '‘',
    rdquo: '”', ldquo: '“', ndash: '–', mdash: '—', hellip: '…', bull: '•', times: '×' };
  return String(source ?? '')
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<li\b[^>]*>/gi, '• ')
    .replace(/<\/(?:p|div|li|h[1-6]|tr)>|<br\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, key) => {
      if (key[0] !== '#') return entities[key] ?? match;
      const number = key[1].toLowerCase() === 'x' ? parseInt(key.slice(2), 16) : Number(key.slice(1));
      return number <= 0x10ffff ? String.fromCodePoint(number) : match;
    })
    .split('\n').map(line => line.replace(/[\t ]+/g, ' ').trim()).filter(Boolean).join('\n').trim();
}

function slugify(value) {
  return value.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function nameKey(value) {
  return slugify(value.replace(/\s*\([^)]*\)\s*$/, ''));
}

function photoUrls(values) {
  return [...new Set(values.flat().filter(value => {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && (
        (url.hostname === 'm.media-amazon.com' && url.pathname.startsWith('/images/')) ||
        (url.hostname === 'smartpos.amazon.in' && url.pathname.startsWith('/images/45139/'))
      );
    } catch {
      return false;
    }
  }))];
}

function displayValue(value) {
  if (value === null || value === undefined || value === '') return '';
  if (Array.isArray(value)) return value.map(displayValue).filter(Boolean).join(', ');
  if (typeof value !== 'object') return text(value);
  const label = value.displayValue ?? value.label ?? value.value ?? value.name;
  return label == null ? Object.entries(value).map(([key, val]) => [key, displayValue(val)]).filter(([, val]) => val)
    .map(([key, val]) => key + ': ' + val).join(', ') : displayValue(label);
}

function specifications(value) {
  if (Array.isArray(value)) return value.flatMap(item => {
    const key = text(item.label ?? item.name ?? item.dimensionName ?? item.attributeName ?? item.attribute ?? item.key);
    const val = displayValue(item.displayValue ?? item.attributeValue ?? item.value ?? item.dimensionValue ?? item.values ?? item.dimensionValues);
    return key && val ? [[key, val]] : [];
  });
  return value && typeof value === 'object'
    ? Object.entries(value).map(([key, val]) => [text(key), displayValue(val)]).filter(([key, val]) => key && val)
    : [];
}

function getMoney(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function variantDetails(raw) {
  const attrs = raw.variantAttributes ?? {};
  const available = attrs.buyingOptions?.singlePurchase?.availability ?? {};
  return {
    sku: raw.sku,
    price: getMoney(attrs.price?.sellingPrice),
    mrp: getMoney(attrs.price?.mrp),
    inStock: available.inStock === true && available.isBuyable !== false && !attrs.deactivated,
    images: photoUrls([attrs.imageUrls ?? []]),
    options: specifications(raw.variantDimensionAttributes),
    details: [...specifications(attrs.specifications), ...specifications(attrs.measurements)]
  };
}

function fromProduct(sku, page) {
  const catalog = page.catalog;
  if (!catalog?.name || !Array.isArray(catalog.variantsDetails)) throw Error('Missing page catalog');
  const allVariants = catalog.variantsDetails.filter(variant => uuid.test(variant.sku)).map(variantDetails);
  const primary = allVariants.find(variant => variant.sku === sku);
  if (!primary?.images.length || primary.price === null) throw Error('Missing requested SKU, images, or price');
  const name = text(catalog.name);
  const sourceCategory = text(catalog.categoryAttributes?.productCategoryName);
  const category = categoryKeys.get(catalog.categoryAttributes?.categoryId);
  if (!category) throw Error('Unmapped category: ' + sourceCategory);
  const description = text(catalog.description);
  const finishText = (name + '\n' + description).toLowerCase();
  const finish = /\bsilver\b/.test(finishText) && !/\bgold\b/.test(finishText) ? 'silver'
    : /\bgold\b/.test(finishText) && !/\bsilver\b/.test(finishText) ? 'gold' : null;
  return {
    sku, name, category, sourceCategory, description, finish,
    price: primary.price, mrp: primary.mrp, inStock: primary.inStock,
    image: primary.images[0], images: primary.images, details: [...primary.options, ...primary.details],
    sizeGuide: typeof catalog.sizeGuide === 'string' ? text(catalog.sizeGuide) : '',
    variants: allVariants.length > 1 ? allVariants.filter(variant => variant.price !== null) : [],
    rating: getMoney(page.ratingDetails?.averageRating),
    reviewCount: getMoney(page.totalReviewCount),
    sourceUrl: origin + '/product/' + sku
  };
}

function idsForMap(map, prefixes) {
  return prefixes.split(' ').map(prefix => {
    const sku = map.get(prefix);
    if (!sku) throw Error('A verified source collection SKU is missing: ' + prefix);
    return sku;
  });
}

async function importCatalog() {
  const files = process.argv.slice(2);
  if (!files.length) throw Error('Provide the saved browser snapshot files.');
  const snapshots = await Promise.all(files.map(async file => JSON.parse(await readFile(file, 'utf8'))));
  const records = Object.assign(Object.create(null), ...snapshots);
  const ids = Object.keys(records).sort();
  if (ids.length !== 420 || ids.some(id => !uuid.test(id))) {
    throw Error('Expected the 420 verified SmartBiz SKUs, received ' + ids.length);
  }
  const byPrefix = new Map(ids.map(sku => [sku.slice(0, 8), sku]));
  if (byPrefix.size !== ids.length) throw Error('Catalog SKU prefix collision');
  const preferred = [...idsForMap(byPrefix, newest), ...[335, 259, 32, 347, 265, 149, 81, 165, 144, 169].map(index => ids[index])];
  const alreadyRanked = new Set(preferred);
  if (alreadyRanked.size !== preferred.length) throw Error('Duplicate SKU in New Arrivals order');
  const ranked = [...preferred, ...ids.filter(id => !alreadyRanked.has(id)).reverse()];
  const bySection = Object.fromEntries(Object.entries(sections).map(([section, values]) => [section, idsForMap(byPrefix, values)]));

  const products = ranked.map(sku => {
    try {
      return fromProduct(sku, records[sku]);
    } catch (error) {
      throw Error(sku + ': ' + error.message);
    }
  });

  const previousSlugs = new Map(originalProducts.map(product => [nameKey(product.name), product.slug]));
  const usedSlugs = new Set();
  const knownSlugs = new Set(previousSlugs.values());
  for (const product of products) {
    const previousSlug = previousSlugs.get(nameKey(product.name));
    const base = previousSlug || slugify(product.name) || product.sku;
    product.slug = usedSlugs.has(base) || (!previousSlug && knownSlugs.has(base)) ? base + '-' + product.sku.slice(0, 8) : base;
    usedSlugs.add(product.slug);
  }

  const inStock = products.filter(product => product.inStock).length;
  const counts = Object.fromEntries([...categoryKeys.values()].map(key => [key, products.filter(p => p.category === key).length]));
  if (inStock !== 314) throw Error('Stock count differs from the source: ' + inStock + ' vs 314');
  const snapshot = {
    source: origin, importedAt: new Date().toISOString(),
    stats: { products: products.length, inStock, outOfStock: products.length - inStock, categories: counts,
      images: products.reduce((sum, item) => sum + item.images.length, 0),
      variantFamilies: products.filter(p => p.variants.length > 1).length },
    products, collections: bySection
  };
  await mkdir(output, { recursive: true });
  await writeFile(resolve(output, 'imported-catalog.js'), 'export const catalogSnapshot = ' + JSON.stringify(snapshot) + ';\n');
  console.log('SmartBiz import complete ' + JSON.stringify(snapshot.stats));
}

await importCatalog();
