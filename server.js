// Static server with no dependencies. Railway provides PORT.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const dir = path.join(__dirname, 'public');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

// Everything in public/ is loaded once at start, so no request can reach another file.
const files = new Map();
for (const name of fs.readdirSync(dir)) {
  const body = fs.readFileSync(path.join(dir, name));
  const ext = path.extname(name);
  const text = !['.png', '.woff2'].includes(ext);
  files.set('/' + name, {
    body,
    gzip: text ? zlib.gzipSync(body) : null,
    type: types[ext] || 'application/octet-stream',
    cache: text ? 'no-cache' : 'public, max-age=604800',
  });
}
files.set('/', files.get('/index.html'));

const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/health') return res.end('ok');
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end();
  const file = files.get(url);
  if (!file) {
    // There is only one page, so any other address goes to it. Missing images, scripts and the like stay a 404.
    if (/\.(js|css|map|json|webmanifest|png|jpe?g|svg|ico|woff2?|txt|xml)$/i.test(url)) {
      return res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found');
    }
    return res.writeHead(302, { Location: '/', 'Cache-Control': 'no-cache' }).end();
  }
  const gz = file.gzip && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
  const body = gz ? file.gzip : file.body;
  res.writeHead(200, {
    'Content-Type': file.type,
    'Content-Length': body.length,
    'Cache-Control': file.cache,
    Vary: 'Accept-Encoding',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    ...(gz && { 'Content-Encoding': 'gzip' }),
  });
  res.end(req.method === 'HEAD' ? undefined : body);
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`Time calculator on port ${port}`));
process.on('SIGTERM', () => server.close(() => process.exit(0)));
