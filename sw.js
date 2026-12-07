const CACHE='jmprints-ghpages-v2';
const CORE=[
 './','./index.html','./manifest.webmanifest','./icon.svg','./jm-logo.webp',
 './bundle.01.txt','./app.part02.b64','./app.part03.b64','./app.part04.b64',
 './app.part05.b64','./app.part06.b64','./app.part07.b64','./app.part08.b64','./app.part09.b64'
];
self.addEventListener('install',event=>event.waitUntil(
 caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil(
 caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))
 .then(()=>self.clients.claim())
));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.hostname==='cdn.jsdelivr.net'){
  event.respondWith(caches.match(request).then(async cached=>{
   if(cached)return cached;
   const response=await fetch(request);
   if(response.ok)caches.open(CACHE).then(cache=>cache.put(request,response.clone()));
   return response;
  }).catch(()=>caches.match(request)));
  return;
 }
 if(url.origin===self.location.origin){
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
   if(response.ok)caches.open(CACHE).then(cache=>cache.put(request,response.clone()));
   return response;
  }).catch(()=>caches.match('./index.html'))));
 }
});
