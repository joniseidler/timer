// Macht die App offline nutzbar: zeigt die gespeicherte Version und holt im Hintergrund die neue.
const C='timer-app',F=['./','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(C).then(async c=>{
    const old=await c.match(e.request,{ignoreSearch:true});
    const fresh=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(old){e.waitUntil(fresh.catch(()=>{}));return old}
    return fresh;
  }));
});
