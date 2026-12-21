// Naikkan V setiap merilis versi baru. SW tidak pernah menyentuh IndexedDB/localStorage.
const V='mce-science1-static-v1',A=['./','index.html','bank.js','extra.js','info.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mce-science1-static-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(V).then(h=>h.put('index.html',c)))}return x}).catch(()=>caches.match('index.html')));
 else e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
