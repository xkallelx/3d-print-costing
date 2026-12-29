const CACHE='print-costing-v1-1-0';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/icon.svg','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('print-costing-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Network first, but fall back to the cache after 3 s on a weak connection.
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
const cached=async()=>(await caches.match(q,{ignoreSearch:true}))||(q.mode==='navigate'?await caches.match('./index.html'):undefined);
const net=fetch(q,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(q,r.clone())}return r});
e.waitUntil(net.catch(()=>{}));
e.respondWith(new Promise(ok=>{const t=setTimeout(async()=>{const c=await cached();if(c)ok(c)},3000);net.then(r=>{clearTimeout(t);ok(r)},async()=>{clearTimeout(t);ok((await cached())||Response.error())})}))});
