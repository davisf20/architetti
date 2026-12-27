/* pagina e dati: prima la rete, poi la copia. Foto: subito la copia, intanto scarica la versione nuova */
const C='architetti-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const foto=q.destination==='image'||q.destination==='font';
 const rete=async c=>{const n=await(!foto&&q.url.startsWith(self.location.origin)?fetch(q.url,{cache:'no-cache'}):fetch(q));if(n.ok||n.type==='opaque')await c.put(q,n.clone());return n};
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(q);
  if(foto&&old){e.waitUntil(rete(c).catch(()=>{}));return old}
  try{return await rete(c)}catch(x){if(old)return old;throw x}}))});
