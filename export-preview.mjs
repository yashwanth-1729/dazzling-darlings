import { readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = new URL('./public/', import.meta.url);
const read = name => readFile(new URL(name, root), 'utf8');
const mime = { svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2' };
const files = await readdir(new URL('assets/', root));
const assets = Object.fromEntries(await Promise.all(files.map(async name => {
  const bytes = await readFile(new URL('assets/' + name, root));
  const type = mime[name.split('.').at(-1)];
  if (!type) throw new Error('Unknown asset type: ' + name);
  return [name, 'data:' + type + ';base64,' + bytes.toString('base64')];
})));
const [html, css, snapshot, catalog, app] = await Promise.all(
  ['index.html', 'storefront.css', 'imported-catalog.js', 'catalog.js', 'storefront.js'].map(read)
);
const moduleBody = source => source.replace(/^import .*?;\n/, '').replace(/^export const /gm, 'const ');
const script = [snapshot, catalog, app].map(moduleBody).join('\n').replace(/<\/script/gi, '<\\/script');
const site = html
  .replace('/assets/favicon.svg', assets['favicon.svg'])
  .replace('<link rel="stylesheet" href="/storefront.css">', () => '<style>\n' + css + '\n</style>')
  .replace('<script type="module" src="/storefront.js"></script>', '')
  .replace('</body>', () => '<script id="embedded-assets" type="application/json">' +
    JSON.stringify(assets) + '</script>\n<script type="module">\n' + script + '\n</script>\n</body>');
const destination = resolve(process.argv[2] || 'Dazzling-Darlings.html');
await writeFile(destination, site);
console.log(destination);
