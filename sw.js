self.addEventListener('install',e=>e.waitUntil(caches.open('kfg').then(c=>c.addAll(['./','manifest.json','icon-192.png','icon-512.png']))));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('kfg').then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
