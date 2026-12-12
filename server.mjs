import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./public/', import.meta.url));
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2'
};
const port = Number(process.env.PORT || 4173);

createServer(async (request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let file = resolve(root, '.' + pathname);
  if (!file.startsWith(root) && file + sep !== root) {
    response.writeHead(404).end();
    return;
  }

  try {
    const info = await stat(file);
    if (!info.isFile()) file = resolve(root, pathname === '/admin' || pathname.startsWith('/admin/') ? 'admin.html' : 'index.html');
  } catch {
    if (extname(pathname)) {
      response.writeHead(404).end();
      return;
    }
    file = resolve(root, pathname === '/admin' || pathname.startsWith('/admin/') ? 'admin.html' : 'index.html');
  }

  response.writeHead(200, {
    'Content-Type': contentTypes[extname(file)] || 'application/octet-stream',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer'
  });
  if (request.method === 'HEAD') response.end();
  else createReadStream(file).on('error', () => response.destroy()).pipe(response);
}).listen(port, '127.0.0.1', () => console.log('Dazzling Darlings · http://127.0.0.1:' + port));
