// Offline cache. Bump VERSION when you change the app so phones pick up the new files.
const VERSION='lumen-v10',SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll([...SHELL,'bible.json'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const page=q.mode==='navigate'||q.url.endsWith('index.html');
 // Page: try the network first so updates arrive, fall back to the saved copy offline. Everything else: saved copy first.
 e.respondWith(page?fetch(q).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>x.put(q,c));return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('index.html')))
  :caches.match(q).then(r=>r||fetch(q).then(n=>{const c=n.clone();caches.open(VERSION).then(x=>x.put(q,c));return n})))});
