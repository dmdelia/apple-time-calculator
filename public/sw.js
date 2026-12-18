// Keeps the installed app opening no matter what: the network comes first, so updates arrive at once,
// and the saved copy steps in when there is no connection, the server fails or it takes too long.
const NAME = 'time-v3', WAIT = 4000;
const FILES = ['/', '/inter.woff2', '/favicon.svg', '/apple-touch-icon.png', '/manifest.webmanifest'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));

async function answer(req, page) {
  const { pathname } = new URL(req.url);
  const saved = await caches.match(page ? '/' : req);
  const live = fetch(req).then(async r => {
    if (r.ok && FILES.includes(pathname)) (await caches.open(NAME)).put(pathname, r.clone()).catch(() => {});
    return r;
  });
  if (!saved) return live;
  const late = new Promise(done => setTimeout(done, WAIT));
  const r = await Promise.race([live, late]).catch(() => null);
  // A redirect has status 0 here and is passed on; only real errors fall back to the saved copy.
  return r && (r.ok || r.type === 'opaqueredirect') ? r : saved;
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(answer(e.request, e.request.mode === 'navigate'));
});
