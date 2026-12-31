const CACHE='print-costing-v1-1-1';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/app2-192.png','./icons/app2-512.png','./icons/app2-maskable-192.png','./icons/app2-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data==='update')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('print-costing-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(CACHE).then(async c=>(await c.match(q,{ignoreSearch:true}))||fetch(q).catch(()=>q.mode==='navigate'?c.match('./index.html'):Response.error())))});
