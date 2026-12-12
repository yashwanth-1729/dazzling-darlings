import { writeFile } from 'node:fs/promises';
import { articles, categories, curatedCollections, pages, products } from '../public/catalog.js';

const origin = 'https://dazzlingdarlingss.com';
const checkoutOrigin = (process.env.CHECKOUT_PUBLIC_SUPABASE_URL ?? '').trim().replace(/\/$/, '');
const supabaseKey = (process.env.CHECKOUT_PUBLIC_SUPABASE_KEY ?? '').trim();
if (checkoutOrigin && !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(checkoutOrigin)) {
  throw new Error('CHECKOUT_PUBLIC_SUPABASE_URL must be the public Supabase project URL.');
}
if (supabaseKey && !/^sb_publishable_[A-Za-z0-9_-]+$/.test(supabaseKey)) {
  throw new Error('CHECKOUT_PUBLIC_SUPABASE_KEY must be a Supabase publishable key.');
}
const paths = [
  '/', '/journal',
  ...Object.keys(pages).map(slug => '/pages/' + encodeURIComponent(slug)),
  ...articles.map(({ slug }) => '/journal/' + encodeURIComponent(slug)),
  ...['all', 'new-in', 'bestsellers', ...[...categories, ...curatedCollections].map(([slug]) => slug)]
    .map(slug => '/collections/' + encodeURIComponent(slug)),
  ...products.map(({ slug }) => '/products/' + encodeURIComponent(slug))
];
const urls = [...new Set(paths)].map(path => '  <url><loc>' + origin + path + '</loc></url>');
const output = new URL('../public/', import.meta.url);
await Promise.all([
  writeFile(new URL('runtime.json', output), JSON.stringify({ checkoutOrigin, supabaseKey }) + '\n'),
  writeFile(new URL('sitemap.xml', output), '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n')
]);
