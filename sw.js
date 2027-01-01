const CACHE='scroll-spanish-v18-graphic-refresh';
const FILES=['./','index.html','manifest.json','icon.svg','app.css?v=18','app.js?v=18','phrases.js?v=18','scene-matches.js?v=18','fonts/inter-regular.woff','fonts/inter-bold.woff','atlas1.webp','atlas2.webp','atlas3.webp','atlas4.webp','atlas5.webp','atlas6.webp','atlas7.webp','atlas8.webp','atlas9.webp','atlas10.webp','atlas11.webp','atlas12.webp','atlas13.webp','atlas14.webp','atlas15.webp','atlas16.webp','atlas17.webp','atlas18.webp','atlas19.webp','atlas20.webp','atlas21.webp','aqui-estoy.webp','graphic-168.webp','graphic-187.webp','graphic-264.webp','graphic-303.webp','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(p=>new Request(p,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('scroll-spanish-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 if(e.request.mode==='navigate'){const path=new URL(e.request.url).pathname,scope=new URL(self.registration.scope).pathname;if(path!==scope&&path!==scope+'index.html')return;e.respondWith(fetch(e.request).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return res})));
});
