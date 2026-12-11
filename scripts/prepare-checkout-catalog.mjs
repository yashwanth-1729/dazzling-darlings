import { writeFile } from 'node:fs/promises';
import { catalogImported, products } from '../public/catalog.js';

if (!catalogImported) throw new Error('The imported storefront catalog is required for checkout.');
const snapshot = products.map(({ slug, sku, name, price, inStock }) => ({ slug, sku, name, price, inStock }));
await writeFile(new URL('../supabase/functions/_shared/catalog.generated.mjs', import.meta.url),
  'export const products = ' + JSON.stringify(snapshot, null, 2) + ';\n');
