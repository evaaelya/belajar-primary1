// Saat memperbarui: naikkan angka v1 di baris berikut.
const V='mce-belajar-static-v10',A=["./", "index.html", "english.html", "math.html", "science.html", "english.webmanifest", "math.webmanifest", "science.webmanifest", "bank.js", "extra.js", "info.js", "games.js", "games2.js", "classic.js", "sound.js", "features.js", "spaced.js", "parent.js", "profiles.js", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mce-belajar-static-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const hit=()=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true}));
 if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(r,y)))}return x}).catch(hit));
 else e.respondWith(hit().then(x=>x||fetch(r)))});
