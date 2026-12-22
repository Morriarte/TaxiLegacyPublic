const cacheName = "Rockwheel Games-Taxi Game-2.0";
const contentToCache = [
    "Build/3bfbae1494eb70abec04e1977c37eb29.loader.js",
    "Build/fe08e1e9e9526ec3de28420a2ff54556.framework.js.unityweb",
    "Build/f113dcf665faf5a7504974ccf83a04bf.data.unityweb",
    "Build/318f319f106e8136f89e30308d3cff6f.wasm.unityweb",
    "TemplateData/style.css"

];

self.addEventListener('install', function (e) {
    console.log('[Service Worker] Install');
    
    e.waitUntil((async function () {
      const cache = await caches.open(cacheName);
      console.log('[Service Worker] Caching all: app shell and content');
      await cache.addAll(contentToCache);
    })());
});

self.addEventListener('fetch', function (e) {
    e.respondWith((async function () {
      let response = await caches.match(e.request);
      console.log(`[Service Worker] Fetching resource: ${e.request.url}`);
      if (response) { return response; }

      response = await fetch(e.request);
      const cache = await caches.open(cacheName);
      console.log(`[Service Worker] Caching new resource: ${e.request.url}`);
      cache.put(e.request, response.clone());
      return response;
    })());
});
