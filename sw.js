// кеш для роботи без інтернету; при оновленні програми змініть VER
const VER='ic2rct-19',FILES=['./','index.html','params_ic2.json','manifest.webmanifest','icon-g-192.png','icon-g-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VER).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=VER).map(x=>caches.delete(x)))));self.clients.claim()});
// спершу мережа (щоб оновлення приходили одразу), без мережі — кеш
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
  e.request.url.startsWith(self.location.origin)&&e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(VER).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
