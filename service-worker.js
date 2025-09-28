// Service worker - caching admin prestataires for offline
const CACHE_NAME = 'assibaservice-admin-cache-v1';
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll([ '/','/index.html' ])));
  self.skipWaiting();
});
self.addEventListener('activate', (event) => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if(url.pathname.startsWith('/api/admin/prestataires')){
    // network first for admin API, fallback to cache
    event.respondWith(fetch(event.request).then(resp => { caches.open(CACHE_NAME).then(c=>c.put(event.request, resp.clone())); return resp; }).catch(()=> caches.match(event.request)));
    return;
  }
  // default: try cache first for static, then network
  event.respondWith(caches.match(event.request).then(r => r || fetch(event.request)));
});
