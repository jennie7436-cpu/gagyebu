// 앱 껍데기만 저장(데이터는 저장 안 함). 항상 최신을 먼저 받고 안 되면 저장본.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin)) return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('gb1').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request))); });
