/* Guarda o guia inteiro no celular na primeira visita. Depois funciona sem internet. */
const V='guia-up19-efaf31162d';
const ARQ=['./','./index.html','./manifest.json','./icon.svg','./icon-180.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('guia-up19-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(async c=>{
    const g=await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('./index.html'):null);
    const rede=fetch(e.request).then(r=>{if(r.ok&&r.type==='basic')c.put(e.request,r.clone());return r});
    if(g){e.waitUntil(rede.catch(()=>{}));return g}
    return rede}));
});
