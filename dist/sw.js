const CACHE='kcalframe-v7';
const ASSETS=['./','./index.html','./style.css?v=5','./app.js?v=5','./core.js?v=5','./i18n.js?v=5','./foods.js?v=5','./fridge.js?v=5','./scan.js?v=5','./food-embedding-keys.json?v=5','./food-embeddings.bin?v=5','./icon.svg','./icon-192.png','./icon-512.png','./manifest.webmanifest','./sources.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('kcalframe-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
