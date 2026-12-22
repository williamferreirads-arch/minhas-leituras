self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET') e.respondWith(fetch(e.request).catch(() => new Response('Sem internet', {headers:{'Content-Type':'text/plain;charset=utf-8'}})));
});
