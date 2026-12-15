/* Service worker Français. Hanya menyentuh cache miliknya sendiri (awalan "francais-"). */
const CACHE='francais-v1';
const FILES=['./','index.html','labo.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('francais-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(x=>{if(x.ok)c.put(r.url.split(/[?#]/)[0],x.clone());return x});
    if(!hit)return net.catch(()=>r.mode==='navigate'?c.match('index.html'):Response.error());
    if(r.mode!=='navigate'){net.catch(()=>{});return hit}
    // halaman: coba versi terbaru 2,5 detik, kalau lambat/offline pakai simpanan
    return Promise.race([net.catch(()=>hit),new Promise(ok=>setTimeout(()=>ok(hit),2500))]);
  })());
});
