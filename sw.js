// Only public static resources. Never store API responses, queries or conversations.
const version='copyright-085-local20';
const shell=['./','./index.html','./app.js','./assistant.js','./tokenizer.js','./documents.js','./sources85.js','./regulations85.js','./catalog85.js','./about85.js','./quiz85.js','./quiz-cat85.png','./about-art85.png','./logo-transparent-085.png','./assistant-tutor-085.png','./assets/ort.js',
 './site.webmanifest','./favicon.ico',...['48','180','192','512'].map(n=>'./brand/cat-law-'+n+'.png')];
// Versioned builds read one installed edition until the next install succeeds.
const released=shell.some(file=>file.startsWith('./app'+'.js?v='));
const optional=['./assets/model.onnx','./assets/vec.bin','./assets/ort-wasm-simd.wasm'];
const absolute=file=>new URL(file,self.registration.scope).href;
const allowed=new Set([...shell,...optional].map(absolute));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 // Replace the previous edition only after the complete set is available.
 await cache.addAll(shell.map(file=>new Request(absolute(file),{cache:'reload',redirect:'error'})));
 // 發布過渡期間 CDN 可能尚未同步首頁。版本不符時不接管舊版。
 if(released){
  const script='./app'+'.js?v='+version.slice('copyright-'.length);
  for(const path of ['./','./index.html']){
   const response=await cache.match(new Request(absolute(path)));
   if(!response||!(await response.text()).includes(script.slice(2)))throw Error('Inconsistent release');
  }
 }
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const previous=(await caches.keys()).filter(k=>k.startsWith('copyright-')&&k!==version);
 await self.clients.claim();
 for(const k of previous)await caches.delete(k);
 // 舊版網頁只會提示更新。切換完成後讓原網址重新取用完整的新版，
 // 不打斷文件、查詢或其他網址，也不在首次安裝時重新載入。
 if(released&&previous.length){
  const windows=await self.clients.matchAll({type:'window'});
  for(const client of windows){
   if([absolute('./'),absolute('./index.html')].includes(client.url)){
    client.navigate(client.url).catch(()=>{});
   }
  }
 }
})()));
// Report the installed edition and every required response, including versioned URLs.
self.addEventListener('message',e=>{
 if(e.data!=='offline-status85'||!e.ports[0])return;
 e.waitUntil((async()=>{
  let complete=false;
  try{
   if(await caches.has(version)){
    const cache=await caches.open(version);
    const entries=new Set((await cache.keys()).map(r=>r.url));
    complete=shell.every(file=>entries.has(absolute(file)));
   }
  }finally{e.ports[0].postMessage({version,complete})}
 })());
});
self.addEventListener('fetch',e=>{
 const request=e.request;
 if(request.method!=='GET'||!allowed.has(request.url.split('#')[0]))return;
 e.respondWith((async()=>{
  const cache=await caches.open(version).catch(()=>null);
  const saved=await cache?.match(request).catch(()=>null);
  if(saved&&(released||request.url.startsWith(absolute('./assets/'))||self.navigator.onLine===false))return saved;
  let response;
  try{response=await fetch(request)}
  catch(err){if(saved)return saved;throw err}
  if(!response.ok||response.redirected)return saved||response;
  // A failed write (for example, a full device) must not discard the live response.
  if(cache&&response.status===200&&(!released||optional.map(absolute).includes(request.url)))await cache.put(request,response.clone()).catch(()=>{});
  return response;
 })());
});
