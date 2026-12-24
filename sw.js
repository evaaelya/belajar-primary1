// Saat memperbarui: naikkan angka v1 di baris berikut.
const V='mce-belajar-static-v17',A=["./", "index.html", "english.html", "math.html", "science.html", "english.webmanifest", "math.webmanifest", "science.webmanifest", "bank.js", "extra.js", "info.js", "games.js", "games2.js", "classic.js", "sound.js", "features.js", "trace.js", "spaced.js", "parent.js", "profiles.js", "theme.js", "settings.js", "home2.js", "logo.png", "icon-english-180.png", "icon-english-192.png", "icon-english-512.png", "icon-math-180.png", "icon-math-192.png", "icon-math-512.png", "icon-science-180.png", "icon-science-192.png", "icon-science-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mce-belajar-static-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const hit=()=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true}));
 if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(r,y)))}return x}).catch(hit));
 else e.respondWith(hit().then(x=>x||fetch(r)))});
