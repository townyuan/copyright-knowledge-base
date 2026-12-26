// Keep public law and model assets offline. No cookies, conversations or API responses.
const version='copyright-070.1';
const shell=['./','./index.html','./app.js','./assistant.js','./tokenizer.js','./documents.js','./assets/ort.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('copyright-')&&k!==version)await caches.delete(k);await clients.claim()})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(u.origin!==self.location.origin||e.request.method!=='GET'||u.search||!(/^(?:assets\/(?:model\.onnx|vec\.bin|ort-wasm-simd\.wasm|ort\.js)|index\.html|app\.js|assistant\.js|documents\.js|tokenizer\.js)?$/.test(u.pathname.slice(new URL(self.registration.scope).pathname.length))))return;
 if(!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const c=await caches.open(version);const prev=await c.match(e.request);
 if(prev&&u.pathname.includes('/assets/'))return prev;
 try{const r=await fetch(e.request);if(r.ok&&!r.redirected)await c.put(e.request,r.clone());return r}
 catch(err){if(prev)return prev;throw err}
 })())
})
