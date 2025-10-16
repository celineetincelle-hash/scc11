
const CACHE_NAME = 'winpass_v1';
const urlsToCache = ['/index.html','/partners.html','/map.html','/profile.html','/scan.html','/css/style.css','/js/lang.js','/js/data.js','/js/main.js','/data/partners.json','/images/winpass-logo.svg'];
self.addEventListener('install', e=>{ e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(urlsToCache))); });
self.addEventListener('fetch', e=>{ e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))); });
