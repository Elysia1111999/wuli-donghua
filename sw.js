/* 初中物理动画 Service Worker (20261230-c68c2693a6) */
const CACHE_NAME = 'gewu-v20261230-c68c2693a6';
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./version.json",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E5%85%89%E7%9A%84%E6%8A%98%E5%B0%84%C2%B7%E8%BD%AC%E5%8A%A8%E5%85%A5%E5%B0%84%E5%85%89%E7%BA%BF%E4%B8%8E%E9%87%8F%E8%A7%92%E5%99%A8.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E6%9C%BA%E6%A2%B0%E5%81%9C%E8%A1%A8%C2%B7%E8%BF%87%E5%8D%8A%E5%88%A4%E6%96%AD%E4%B8%8E%E7%89%B9%E6%AE%8A%E6%B5%8B%E9%87%8F%E5%AE%9E%E9%AA%8C%E5%AE%A4.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E5%88%BB%E5%BA%A6%E5%B0%BA%E4%BD%BF%E7%94%A8%C2%B7%E4%BC%B0%E8%AF%BB%E4%B8%8E%E8%A7%86%E5%B7%AE%E5%AE%9E%E9%AA%8C%E5%AE%A4.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E6%9B%B2%E9%9D%A2%E9%95%9C%C2%B7%E5%A4%9A%E8%BE%B9%E5%BD%A2%E9%80%BC%E8%BF%91%E5%9C%86.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E7%83%AD%E6%B0%B4%E5%86%B7%E5%8D%B4%E5%9B%BE%E5%83%8F%E4%B8%8E%E4%BD%93%E6%B8%A9%E8%AE%A1%C2%B7%E8%AF%BE%E5%A0%82%E6%BC%94%E7%A4%BA.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E6%B0%B4%E6%B2%B8%E8%85%BE%E5%AE%9E%E9%AA%8C%E4%B8%8E%E6%B2%B8%E8%85%BE%E6%9D%A1%E4%BB%B6%C2%B7%E8%AF%BE%E5%A0%82%E6%BC%94%E7%A4%BA.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E6%B0%B4%E5%BE%AA%E7%8E%AF%E4%B8%8E%E5%85%AD%E6%80%81%E7%89%A9%E6%80%81%E5%8F%98%E5%8C%96%C2%B73D%E5%9C%B0%E7%90%86%E6%A8%A1%E5%9E%8B.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E9%80%9F%E5%BA%A6%E6%A6%82%E5%BF%B5%C2%B7%E6%AF%94%E5%80%BC%E5%AE%9A%E4%B9%89%E4%B8%8E%E5%8D%95%E4%BD%8D%E6%8D%A2%E7%AE%97%E5%AE%9E%E9%AA%8C%E5%AE%A4.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E5%87%B8%E9%80%8F%E9%95%9C%E6%88%90%E5%83%8F%C2%B73D%E5%85%89%E8%B7%AF%E6%BC%94%E7%A4%BA.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E5%87%B8%E9%80%8F%E9%95%9C%E6%88%90%E5%83%8F%C2%B7%E5%A4%9A%E7%BB%84%E7%89%A9%E5%83%8F%E5%85%89%E8%B7%AF%E5%9B%BE.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E6%B8%A9%E5%BA%A6%E8%AE%A1%E5%8E%9F%E7%90%86%C2%B7%E8%A7%86%E7%BA%BF%E8%AF%AF%E5%B7%AE%E4%B8%8E%E9%9B%B6%E4%B8%8B%E8%AF%BB%E6%95%B0%C2%B7%E8%AF%BE%E5%A0%82%E6%BC%94%E7%A4%BA.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E7%9C%BC%E7%9D%9B%E7%9A%84%E8%B0%83%E7%84%A6%E4%B8%8E%E8%A7%86%E5%8A%9B%E7%9F%AB%E6%AD%A3.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E6%B6%B2%E5%8C%96%E7%A9%BA%E9%97%B4%E5%AE%9A%E4%BD%8D%E4%B8%8E%E5%9B%9E%E5%8D%97%E5%A4%A9%C2%B7%E8%AF%BE%E5%A0%82%E6%BC%94%E7%A4%BA.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E8%BF%90%E5%8A%A8%E7%9A%84%E7%9B%B8%E5%AF%B9%E6%80%A7%C2%B7%E5%8F%82%E7%85%A7%E7%89%A9%E5%88%87%E6%8D%A2%E4%B8%8E%E9%A3%8E%E6%B4%9E%E7%AD%89%E6%95%88%E5%AE%9E%E9%AA%8C%E5%AE%A4.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E8%92%B8%E5%8F%91%E5%90%B8%E7%83%AD%E4%B8%8E%E5%BD%B1%E5%93%8D%E5%9B%A0%E7%B4%A0%C2%B7%E8%AF%BE%E5%A0%82%E6%BC%94%E7%A4%BA.html",
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/%E7%9B%B4%E7%BA%BF%E8%BF%90%E5%8A%A8%C2%B7%E6%B0%94%E6%B3%A1%E6%8F%8F%E7%82%B9%E5%9B%BE%E5%83%8F%E4%B8%8E%E5%88%97%E8%BD%A6%E8%BF%87%E6%A1%A5%E5%AE%9E%E9%AA%8C%E5%AE%A4.html"
];
const LAZY_CACHE_URLS = [
  "./%E8%87%AA%E5%AE%9A%E4%B9%89/models/base.glb"
];
let _cachePromise = null;
function getCache() {
  return _cachePromise || (_cachePromise = caches.open(CACHE_NAME));
}

async function fetchAndPut(cache, url) {
  try {
    const res = await fetch(new Request(url, { cache: 'reload' }));
    if (!res || !res.ok) throw new Error('HTTP error');
    await cache.put(url, res);
  } catch (_) {
    const retry = await fetch(new Request(url, { cache: 'reload' }));
    if (retry && retry.ok) await cache.put(url, retry);
  }
}

async function warmLazyCache() {
  if (!LAZY_CACHE_URLS.length) return;
  try {
    const cache = await getCache();
    for (const url of LAZY_CACHE_URLS) {
      const existing = await cache.match(url);
      if (!existing) {
        try {
          await fetchAndPut(cache, url);
        } catch (_) {}
      }
    }
  } catch (_) {}
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    getCache().then((cache) =>
      Promise.all(PRECACHE_URLS.map((url) => fetchAndPut(cache, url)))
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('gewu-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
      .then(() => {
        warmLazyCache();
      })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.endsWith('/version.json')) {
    event.respondWith(
      fetch(new Request(req, { cache: 'no-store' }))
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            getCache().then((c) => c.put('./version.json', copy));
          }
          return res;
        })
        .catch(() => caches.match('./version.json'))
    );
    return;
  }

  const isNav = req.mode === 'navigate';
  event.respondWith(
    getCache().then((cache) =>
      cache.match(req, { ignoreSearch: isNav }).then((cached) => {
        if (cached) return cached;
        if (isNav) {
          const scopePath = new URL('./', self.location.href).pathname;
          const cleanScope = scopePath.endsWith('/') ? scopePath.slice(0, -1) : scopePath;
          if (url.pathname === scopePath || url.pathname === cleanScope) {
            return cache.match('./index.html').then((idx) => idx || fetch(req));
          }
        }
        return fetch(new Request(req, { cache: 'reload' }))
          .then((res) => {
            if (res && res.ok && res.type === 'basic') {
              const copy = res.clone();
              cache.put(req, copy);
            }
            return res;
          })
          .catch(() => cache.match(req, { ignoreSearch: isNav }));
      })
    )
  );
});
