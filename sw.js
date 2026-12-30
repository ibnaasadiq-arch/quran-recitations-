self.addEventListener('install',e=>{
  e.waitUntil(caches.open('quran-v1').then(c=>c.addAll(['./','index.html'])));
});
self.addEventListener('fetch',e=>{
  const url=e.request.url;
  if(!url.startsWith(self.location.origin) && !url.includes('api.alquran.cloud')) return;
  e.respondWith(
    fetch(e.request).then(r=>{
      if(r.ok){const copy=r.clone();caches.open('quran-v1').then(c=>c.put(e.request,copy));}
      return r;
    }).catch(()=>caches.match(e.request))
  );
});
