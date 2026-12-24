const CACHE='kcalframe-v9';
const ASSETS=['./','./index.html','./style.css?v=7','./app.js?v=7','./core.js?v=7','./i18n.js?v=7','./foods.js?v=7','./fridge.js?v=7','./scan.js?v=7','./world-embedding-keys.json?v=7','./world-embeddings.bin?v=7','./world-foods.js?v=7','./usda-reference.js?v=7','./icon.svg','./icon-192.png','./icon-512.png','./manifest.webmanifest','./sources.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('kcalframe-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
