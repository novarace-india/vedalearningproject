import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('./ThinkTrail.html', import.meta.url));
createServer((req, res) => {
  const path = req.url.split('?')[0];
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end();
  if (!['/', '/index.html', '/ThinkTrail.html'].includes(path)) return res.writeHead(404).end();
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    'Content-Length': page.length
  });
  res.end(page);
}).listen(Number(process.env.PORT || 5173), '0.0.0.0');
