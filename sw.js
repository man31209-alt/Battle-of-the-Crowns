// Offline support: keeps a copy of the game on the phone after the first visit.
const CACHE='boc-v137-3d2';
const FILES=['./','index.html','game.js','lib/three.min.js','lib/three.module.min.js','lib/GLTFLoader.js','lib/addons/utils/BufferGeometryUtils.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
// v135: the paintings live in their own cache, which an update does not throw away.
const ART='boc-art-1';
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==ART).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin===location.origin&&url.pathname.indexOf('/art/')>=0){
    // Paintings: show the saved copy at once, and fetch a fresh one in the background for next time.
    e.respondWith(caches.open(ART).then(ca=>ca.match(req,{ignoreSearch:true}).then(hit=>{const net=fetch(req).then(r=>{if(r&&r.ok)ca.put(req,r.clone());return r});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net})));
  }else if(url.origin===location.origin){
    // Network first so updates arrive when online; fall back to the saved copy offline.
    e.respondWith(fetch(req).then(r=>{const c=r.clone();caches.open(CACHE).then(ca=>ca.put(req,c));return r}).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
  }else if(url.hostname.includes('fonts.g')){
    e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{const c=res.clone();caches.open(CACHE).then(ca=>ca.put(req,c));return res})));
  }
});
