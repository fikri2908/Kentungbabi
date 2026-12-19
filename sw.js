// Network-first: selalu ambil versi terbaru kalau ada internet, salinan offline sebagai cadangan
const C='pir-v5',F=['./','./index.html','./exceljs.min.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const rq=e.request;
  if(rq.method!=='GET'||new URL(rq.url).origin!==location.origin)return;
  const net=fetch(rq,{cache:'no-cache'}).then(r=>{
    if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(rq,cp))}
    return r;
  });
  net.catch(()=>{});
  const wait=new Promise((_,no)=>setTimeout(no,3500));
  e.respondWith(Promise.race([net,wait]).catch(()=>caches.match(rq).then(r=>r||caches.match('./index.html'))));
});
