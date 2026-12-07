const CACHE='jmprints-ghpages-v1';
const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg','./app.bundle.b64'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);
 if(u.hostname==='cdn.jsdelivr.net') {e.respondWith(caches.match(req).then(async c=>{if(c)return c;const r=await fetch(req);if(r.ok)caches.open(CACHE).then(x=>x.put(req,r.clone()));return r}).catch(()=>caches.match(req)));return;}
 if(u.origin===self.location.origin)e.respondWith(caches.match(req).then(c=>c||fetch(req).then(r=>{if(r.ok)caches.open(CACHE).then(x=>x.put(req,r.clone()));return r}).catch(()=>caches.match('./index.html'))));
});