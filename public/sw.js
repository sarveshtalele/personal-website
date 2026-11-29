/*
 * sarveshtalele.org service worker: makes repeat visits load from the device.
 *
 *  - /_astro/*  (fingerprinted CSS, JS, images, fonts): cache-first, forever.
 *    A new deploy produces new file names, so these never go stale.
 *  - Images, covers, icons, llms/sitemap files: stale-while-revalidate (shown
 *    instantly from the cache, refreshed in the background).
 *  - Pages (HTML): network-first with a short timeout, falling back to the
 *    cached copy (also when offline). A new article is never hidden behind an
 *    old copy when the network answers.
 *
 * Bump VERSION to drop every cache.
 */
const VERSION = 'v1';
const STATIC = `static-${VERSION}`;
const RUNTIME = `runtime-${VERSION}`;
const PAGES = `pages-${VERSION}`;
const NETWORK_TIMEOUT_MS = 2500;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((c) => c.addAll(['/', '/newsletter/']).catch(() => {}))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.endsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const cacheFirst = async (req) => {
  const cache = await caches.open(STATIC);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
};

const staleWhileRevalidate = async (req, event) => {
  const cache = await caches.open(RUNTIME);
  const hit = await cache.match(req);
  const update = fetch(req)
    .then((res) => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    })
    .catch(() => hit);
  if (hit) {
    event.waitUntil(update);
    return hit;
  }
  return update;
};

const networkFirst = async (req) => {
  const cache = await caches.open(PAGES);
  try {
    const res = await Promise.race([
      fetch(req),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), NETWORK_TIMEOUT_MS)),
    ]);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    const hit = (await cache.match(req)) ?? (await cache.match(req, { ignoreSearch: true }));
    return hit ?? fetch(req);
  }
};

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Prerender/prefetch requests and the search index go straight to the network.
  if (url.pathname.startsWith('/pagefind/')) return;

  if (url.pathname.startsWith('/_astro/')) {
    event.respondWith(cacheFirst(req));
  } else if (req.mode === 'navigate' || req.destination === 'document') {
    event.respondWith(networkFirst(req));
  } else if (/\.(png|jpe?g|webp|avif|gif|svg|ico|woff2?|txt|xml)$/.test(url.pathname)) {
    event.respondWith(staleWhileRevalidate(req, event));
  }
});
