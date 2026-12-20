/* Service worker para uso offline quando o app é hospedado em HTTPS (ex.: GitHub Pages). */
const CACHE = 'licoes-de-vida-v20261220b';
const FILES = ['./','index.html','css/style.css','js/persist.js','js/app.js','js/profile.js','js/data-ideas.js','js/data-stories.js','js/data-cases.js','js/data-fails.js','js/data-dilemmas.js','js/data-more.js','js/data-carreira.js','js/data-deep.js','js/data-mundo.js','js/data-videos.js','js/data-updates.js','js/i18n.js','js/i18n-ui.js','js/i18n-ui2.js','js/i18n-ui3.js','js/i18n-en.js','js/i18n-es.js','js/i18n-deep-en.js','js/i18n-deep-es.js','js/data-weekly.js','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
