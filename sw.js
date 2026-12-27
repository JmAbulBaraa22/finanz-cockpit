// Hülle der App zuerst aus dem Speicher: sie ist sofort da, auch ohne Netz. Eine neue Version lädt im Hintergrund und gilt ab dem nächsten Öffnen.
// Kontodaten laufen hier nie durch: nur GET an die eigene Seite und an Google Fonts.
const CACHE = 'finanz-cockpit-9b4fd6af3cb0', SCHRIFT = 'finanz-cockpit-schrift', HUELLE = ["./","index.html","manifest.webmanifest","textur.webp","ring-192.png","ring-512.png","ring-apple-180.png","ring-maskable-192.png","ring-maskable-512.png","bilder/bluete-1.webp","bilder/bluete-2.webp","bilder/bluete-3.webp","bilder/bluete-4.webp","bilder/blueten.webp","bilder/finsternis.webp","bilder/mond.webp","bilder/motiv-mond.webp","bilder/motiv-silber.webp","bilder/motiv-welle.webp","bilder/wald.webp","bilder/welle.webp","bilder/wolken.webp"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(HUELLE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => ![CACHE, SCHRIFT].includes(n)).map((n) => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) e.respondWith(caches.open(CACHE).then((c) => c.match(e.request.mode === 'navigate' ? 'index.html' : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(caches.open(SCHRIFT).then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((n) => { if (n.ok || n.type === 'opaque') c.put(e.request, n.clone()); return n; }))));
});
