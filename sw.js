const C='vok-v11',F=['./','index.html','manifest.webmanifest','icon.png','WORDNET-LICENSE.txt'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('vok-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// answer from the cache at once, fetch the newer file in the background for the next start
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const hit=caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}));
  const net=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(C)).put(e.request,r.clone());return r;});
  e.respondWith(hit.then(h=>h||net));e.waitUntil(net.catch(()=>{}));});
