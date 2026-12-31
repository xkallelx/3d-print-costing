const CACHE='print-costing-v1-0-4';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/app-192.png','./icons/app-512.png','./icons/app-maskable-192.png','./icons/app-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('print-costing-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(q,copy))}return r}).catch(async()=>(await caches.match(q,{ignoreSearch:true}))||(q.mode==='navigate'?caches.match('./index.html'):Response.error())))});
