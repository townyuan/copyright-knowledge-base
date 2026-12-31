const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const app=fs.readFileSync('app.js','utf8'),source=fs.readFileSync('sources85.js','utf8');
const {catalog85,additions85,relations85}=vm.runInNewContext(source+'\n;({catalog85,additions85,relations85})');
const original=JSON.parse(app.match(/const library84=(\[[\s\S]*?\]), by84=/)[1]);
test('來源、導讀 ID 與關聯一致',()=>{
 assert.equal(catalog85.length,35);assert.equal(new Set(catalog85.map(x=>x.docId)).size,35);
 assert.equal(original.length,189);assert.equal(additions85.length,7);
 const ids=new Set([...original,...additions85].map(v=>v.key));assert.equal(ids.size,196);
 for(const c of catalog85)assert.ok(['www.tipo.gov.tw','law.moj.gov.tw'].includes(new URL(c.url).hostname));
 for(const v of additions85){assert.equal(v.aiEligible,false);assert.equal(v.url,catalog85.find(c=>c.docId===v.docId).url);for(const id of v.related)assert.ok(ids.has(id),`${v.key} → ${id}`)}
 for(const [k,links] of Object.entries(relations85)){assert.ok(ids.has(k));for(const id of links)assert.ok(ids.has(id))}
 assert.match(additions85.find(v=>v.key==='X3').raw,/非官方原文/);
});
test('法律名稱和同號條文定位',()=>{
 const fn=app.match(/function number\(\)\{[^\n]+\}/)[0],amb=app.match(/function ambiguous85\(\)\{[^\n]+\}/)[0];
 const ctx=vm.createContext({regulationNumber85:()=>'',reading:false,query:'',D:{L18:{},X4:{},X5:{},X6:{}},norm:s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'')});vm.runInContext(fn+'\n'+amb,ctx);
 for(const [q,id,ambiguous] of [['第18條','L18',true],['民法第18條','X4',false],['著作權法第18條','L18',false],['第184條','X5',false],['民法第195條','X6',false],['民法第999條','NO_CIVIL',false]]){ctx.query=q;assert.equal(ctx.number(),id,q);assert.equal(ctx.ambiguous85(),ambiguous,q)}
});
test('七大分類、官方來源及相關條文',()=>{
 const {groups85,filterCatalog85}=vm.runInNewContext(source+'\n;({groups85,filterCatalog85})');
 const docs=vm.runInNewContext(fs.readFileSync('documents.js','utf8')+'\n;D');
 const categories=Object.values(groups85);
 assert.deepEqual(categories.map(c=>filterCatalog85(c,false,'').length),[2,14,3,1,1,13,1]);
 const fresh=filterCatalog85('全部',true,'');
 assert.equal(fresh.length,15);
 assert.equal(new Set(catalog85.map(x=>x.k)).size,35);
 assert.equal(new Set(fresh.map(x=>x.url)).size,15);
 for(const x of fresh){
  assert.ok(docs['L'+x.relatedLaw],x.name);
  assert.ok(x.note && x.date && x.url.startsWith('https://'));
  assert.equal(x.aiEligible,false);
  assert.equal(x.raw,undefined);
 }
 assert.deepEqual(Array.from(fresh,x=>x.url.split(/pcode=|copyright\//).pop()).sort(),
  ['J0070019','J0070042','J0070021','J0070020','729-21199.html','J0070024','729-21195.html','G0350045','J0070025','693-8440.html','749-21138.html','J0070026','J0070050','J0070052','J0070051'].sort());
 assert.equal(filterCatalog85('著作權相關子法',true,'教科用書 ４７')[0].name,'著作權法第四十七條第三項之使用報酬率');
 assert.equal(filterCatalog85('官方函釋',false,'971211b')[0].k,'X0');
 assert.equal(filterCatalog85('官方函釋',true,'').length,0);
 assert.equal(filterCatalog85('國際條約及協定',false,'AIT')[0].relatedLaw,'4');
});
const fullSource=source+'\n'+fs.readFileSync('regulations85.js','utf8');
const {guides85,regulationNumber85,articleIndex85,texts85}=vm.runInNewContext(fullSource+'\n;({guides85,regulationNumber85,articleIndex85,texts85})');
test('15 份正文逐條對應 202 筆導讀及站內閱讀鍵',()=>{
 const expected=[55,7,19,19,8,24,2,7,3,22,3,3,11,11,8];
 const docs=vm.runInNewContext(source+'\n;regulations85');
 assert.deepEqual(Array.from(docs,([id])=>articleIndex85.get(id).size),expected);
 const ids=new Set([...original,...additions85,...guides85].map(x=>x.key));
 assert.equal(ids.size,398);
 for(const [id,code] of docs){
  const c=catalog85.find(x=>x.k===id);
  assert.equal(articleIndex85.get(id).get('1'),id);
  for(const [no,body] of texts85[code]){
   const v=guides85.find(x=>x.key===articleIndex85.get(id).get(no));
   assert.equal(v.docId,id);assert.equal(v.url,c.url);
   assert.equal(v.aiEligible,false);assert.ok(v.plain&&v.q&&v.example.length);
   assert.ok(body.length>0);assert.equal(v.raw.replace(/<\/?p>/g,''),body.replaceAll('\n',''));
   for(const k of v.related)assert.ok(ids.has(k),k);
   assert.equal(regulationNumber85(c.name+v.id),v.key,v.title);
   assert.equal(regulationNumber85(v.id,id),v.key);
  }
 }
});
test('條次、點次及增訂條不混用',()=>{
 for(const [q,id] of [['集管條例第4條之1','R-CMO_4-1'],['集管條例第4-1條','R-CMO_4-1'],['網路免責辦法第3條','R-ISP_3'],['教材報酬率第３點','R-RATES_3'],['教材報酬率第3條','NO_REGULATION'],['台美協定第22條','R-US_22'],['著作權法第18條',''],['民法第18條','']])assert.equal(regulationNumber85(q),id,q);
 assert.equal(regulationNumber85('第18條','R-CMO'),'R-CMO_18');
 assert.equal(regulationNumber85('第18條','R-ISP'),'NO_REGULATION');
 assert.match(guides85.find(x=>x.key==='R-RATES_6').raw,/百分之七十五/);
 assert.match(guides85.find(x=>x.key==='R-CUSTOMS_4').raw,/刪除/);
});
test('202 筆逐條導讀皆有完整且不重複的情境比較、實務案例與常見誤解',()=>{
 const keys=vm.runInNewContext(fullSource+'\n;Object.keys(exercises85)');
 assert.equal(guides85.length,202);
 assert.deepEqual([...keys].sort(),Array.from(guides85,v=>v.key).sort());
 const render=vm.runInNewContext(app.slice(app.indexOf('const paths84='),app.indexOf('function sync84('))+'\n;plainBlock',
  {by84:Object.fromEntries(guides85.map(v=>[v.key,v]))});
 for(const field of ['compare','job','myth']){
  assert.equal(new Set(guides85.map(v=>JSON.stringify(v[field]))).size,202,field);
 }
 for(const v of guides85){
  assert.ok([4,6].includes(v.compare.length),v.key);
  assert.notEqual(v.compare[0],v.compare[2],v.key);
  assert.ok(v.job.length>=4,v.key);
  assert.equal(v.myth.length,2,v.key);
  const html=render(v.key);
  for(const label of ['舉個例子','情境比較','實務案例','常見誤解'])assert.ok(html.includes(label+'</summary>'),v.key);
  for(const item of [...v.compare,...v.job,...v.myth]){
   assert.ok(typeof item==='string' && item.trim() && !/[<>]/.test(item),v.key);
   assert.ok(html.includes(item),v.key);
  }
 }
});
test('逐條資料載入順序、快取及本機白名單',()=>{
 const index=fs.readFileSync('index.html','utf8');
 assert.match(index,/sources85\.js.*regulations85\.js.*app\.js/);
 for(const file of ['sw.js','preview-local.cjs','.github/workflows/pages.yml'])assert.ok(fs.readFileSync(file,'utf8').includes('regulations85.js'));
});
test('區分強制義務、裁量及例外',()=>{
 const byKey=new Map(guides85.map(v=>[v.key,v]));
 const cases=[
  ['R-CMO_11','plain',/先後加入.*同時加入.*三十日.*均未入會/],
  ['R-CMO_15-1','compare',/即當然解任/],
  ['R-CMO_18','plain',/年度表冊.*自行或委託會計師/],
  ['R-CMO_45','plain',/撤換命令.*情節重大/],
  ['R-ISP_4','plain',/可要求補正.*次日.*五個工作日/],
  ['R-ISP_6','plain',/必須通知補正.*次日.*五個工作日/],
  ['R-MEDIATION_5-1','compare',/應通知限期補繳.*應通知限期補正/],
  ['R-MEDIATION_9','compare',/經當事人申請.*應迴避/],
  ['R-PLATE_15','compare',/應通知限期補正/],
  ['R-CUSTOMS_3','plain',/補正前不影響通關/],
  ['R-US_8','plain',/錄音著作.*限制或不予保護/],
  ['R-DATA_4','plain',/危及正常營運，或.*一千筆以上.*發現後七十二小時/],
  ['R-CONTROL_8','plain',/重大違規或.*重大損害之虞.*接獲報告後十日/],
  ['R-AUDIT_6','plain',/報告出具日起至少保存五年/]
 ];
 for(const [key,field,rule] of cases)assert.match(String(byKey.get(key)[field]),rule,key);
});
test('報酬計算與申請規費分開核算',()=>{
 const get=key=>guides85.find(v=>v.key===key);
 assert.equal(200*54*1000/1000/10,1080);
 assert.match(String(get('R-MUSIC_12').job),/一千零八十元.*二萬元.*特殊事由/);
 assert.match(String(get('R-RATES_2').job),/625 元.*1,250 元.*1,875 元/);
 assert.match(String(get('R-RATES_5').job),/兩分鐘.*三分鐘.*2,500 元/);
 assert.match(String(get('R-FEES_2').job),/3,000 元.*6,000 元.*另外估算使用報酬/);
 assert.match(String(get('R-CMOFEES_2').job),/28,000 元.*5,000 元.*33,000 元/);
});
test('原有 196 筆逐筆顯示五項導讀及完整案例',()=>{
 const records=[...original,...additions85];
 const render=vm.runInNewContext(app.slice(app.indexOf('const paths84='),app.indexOf('function sync84('))+'\n;plainBlock',
  {by84:Object.fromEntries(records.map(v=>[v.key,v]))});
 assert.equal(records.length,196);
 for(const v of records){
  const html=render(v.key);
  assert.ok(v.example.length && [4,6].includes(v.compare.length) && v.job.length>=4,v.key);
  assert.notEqual(v.compare[0],v.compare[2],v.key);
  assert.equal(v.myth.length,2,v.key);
  for(const title of ['白話摘要','舉個例子','情境比較','實務案例','常見誤解'])
   assert.ok(html.includes(title+'</summary>'),v.key+' '+title);
  for(const item of [v.plain,...v.example,...v.compare,...v.job,...v.myth]){
   assert.ok(typeof item==='string' && item.trim() && !/[<>]/.test(item),v.key);
   assert.ok(html.includes(item),v.key);
  }
 }
});
test('原有導讀區分修正施行、沒收與沒入，以及指引與函釋的適用情境',()=>{
 const byKey=new Map([...original,...additions85].map(v=>[v.key,v]));
 for(const key of ['L91','L91-1','L98','L98-1','L100','L117'])
  assert.match(byKey.get(key).plain,/111 年.*尚未施行/,key);
 assert.match(byKey.get('L91-1').myth[1],/破獲.*可以減輕其刑.*沒有規定免刑/);
 assert.match(byKey.get('L98').plain,/不屬於犯人.*可以沒收/);
 assert.match(byKey.get('L98-1').plain,/逃逸而無法確認.*司法警察機關.*沒入/);
 assert.match(byKey.get('L115-1').plain,/應提供.*可提供/);
 assert.match(byKey.get('G6').plain,/合理使用.*不確定/);
 assert.match(String(byKey.get('X0').compare),/動畫配音.*MV 歌舞/);
});
// 在無網路及模型的環境執行本站的索引、搜尋與兩套閱讀模板。
function regression85(read=file=>fs.readFileSync(file,'utf8')){
 const nodes=new Map();
 const element=()=>({value:'',addEventListener(){},classList:{remove(){},contains(){return false}},
  set innerHTML(s){this.html=s},get innerHTML(){return this.html},
  get textContent(){return (this.html||'').replace(/<[^>]+>/g,'')},set textContent(s){this.html=s},
  remove(){},scrollIntoView(){}});
 const document={addEventListener(){},createElement:element,querySelectorAll:()=>[],
  querySelector(sel){if(!nodes.has(sel))nodes.set(sel,element());return nodes.get(sel)}};
 const env={window:{__LOCAL_PREVIEW_NO_AI__:true},document,ResizeObserver:class{observe(){}},vecIds:[]};
 const api=vm.runInNewContext([read('sources85.js'),read('regulations85.js'),read('documents.js'),read('app.js').split('\nrun();')[0],
  '({D,keys,library84,readerHTML84,plainBlock,docOf81,caseTools,articleHeading,names,scope85,filterCatalog85,by84,Q,search(q,d="",expand=true,scope="LGSO"){query=q;reading=!!d;doc=d;expanded=expand;sources53=scope;filter();return results}})'].join('\n;'),env);
 const script=api.readerHTML84.split('<script>').pop().split('</script>')[0];
 const reader=vm.runInNewContext(script.replace('SEED84','0')+'\n;({draw,lookup(q){$("input").value=q;refresh();return records}})',{document,DATASET:api.library84});
 return {...api,reader,nodes};
}
const site=regression85();
test('398 筆文件、五項內容、官方連結與小助教延伸閱讀逐筆一致',()=>verifyReading85(site));
function verifyReading85(site){
 const {D,keys,names,library84:rows,reader,nodes,docOf81}=site;
 assert.equal(keys.length,398);
 assert.equal(Object.keys(names).length,35);
 assert.deepEqual([...keys].sort(),[...rows.map(v=>v.key)].sort());
 let edges=0;
 for(const c of catalog85){
  assert.equal(D[c.k].u,c.url,c.k);
  const doc=docOf81(c.k);
  assert.ok(names[doc],doc);
  const children=keys.filter(k=>docOf81(k)===doc);
  assert.equal(children[0]===c.k||c.k==='S1',true,c.k);
  assert.deepEqual([...site.search('',doc)],[...children],doc);
  if(c.relatedLaw)assert.ok(site.by84['L'+c.relatedLaw]);
 }
 for(const [i,v] of rows.entries()){
  const k=v.key,record=D[k],html=site.plainBlock(k);
  reader.draw(i);
  const article=nodes.get('#read').innerHTML;
  assert.ok(!/undefined|\[object Object\]|data-go="-1"/.test(article),k);
  assert.ok(html.includes('data-reader84="'+k+'"'),k);
  assert.ok(article.includes(v.q)&&article.includes(record.h||'附錄問題'),k);
  assert.equal(nodes.get('#source').href,record.u,k);
  if(/^L\d/.test(k))assert.equal(new URL(record.u).searchParams.get('flno'),k.slice(1));
  for(const field of [v.plain,...v.example,...v.compare,...v.job,...v.myth])
   assert.ok(html.includes(field)&&article.includes(field),k+' '+field);
  const targets=[...article.matchAll(/data-go="(\d+)"/g)].map(m=>rows[+m[1]].key);
  assert.deepEqual(targets,[...v.related],k);
  assert.ok(!targets.includes(k)&&new Set(targets).size===targets.length,k);
  edges+=targets.length;
  for(const [,id] of record.h.matchAll(/href="#(note\d+)"/g))assert.ok(D.G16.h.includes('id="'+id+'"'),id);
  for(const [,dest] of site.caseTools(k).matchAll(/data-jump81="([^"]+)"/g))assert.ok(D[dest],dest);
 }
 assert.equal(edges,982);
 for(const q of site.Q)for(const key of q[3].split(' '))assert.ok(D[key],key);
}
test('逐筆從站內、文件目錄、法源清單及專心讀搜尋正文和五項導讀',()=>verifySearch85(site));
function verifySearch85(site){
 const {library84:rows,reader,docOf81,D}=site;
 for(const [i,v] of rows.entries()){
  const k=v.key,doc=docOf81(k),owner=catalog85.find(c=>docOf81(c.k)===doc);
  const named=v.regulation?v.title:/^L\d/.test(k)?v.source:v.title;
  assert.ok(site.search(named).includes(k),k+' '+named);
  assert.ok(reader.lookup(named).includes(i),k+' 小助教 '+named);
  for(const text of [v.plain,v.example[0],v.compare[1],v.job[1],v.myth[1],D[k].raw].filter(Boolean)){
   const term=text.trim().slice(0,24).trim();
   assert.ok(site.search(term,'',false).includes(k),k+' 全文 '+term);
   assert.ok(site.search(term,doc,false).includes(k),k+' 目錄 '+term);
   assert.ok(reader.lookup(term).includes(i),k+' 專心讀 '+term);
   assert.ok(site.filterCatalog85('全部',false,term).some(c=>c.k===owner.k),k+' 清單 '+term);
  }
 }
}
test('搜尋定位、分類範圍及同號法規',()=>{
 for(const [q,k] of [['館藏數位化','L48'],['集管條例第４條之１','R-CMO_4-1'],['教材報酬率第 3 點','R-RATES_3'],['民法第18條','X4'],['著作權法第18條','L18'],...catalog85.filter(c=>c.no).map(c=>[c.no,c.k])]){
  assert.equal(site.search(q)[0],k,q);
  assert.equal(site.library84[site.reader.lookup(q)[0]]?.key,k,q);
 }
 assert.deepEqual([...site.search('第18條')],['L18','X4']);
 assert.deepEqual([...site.search('第18條','X4')],['X4']);
 assert.deepEqual([...site.search('民法第18條之1')],[]);
 for(const scope of 'LGSO')assert.deepEqual([...site.search('','',true,scope)],[...site.keys.filter(k=>site.scope85(k)===scope)]);
});
test('已刪除條文的案例導向相關主題，原文仍可搜尋及按條號定位',()=>{
 const {library84:rows,reader,search,docOf81}=site
 const expected={L14:'L47',L38:'L37',L67:'L52',L68:'L48',L72:'L41',L73:'L37',L74:'L',L75:'L',L76:'L13',L77:'L9',L78:'L79',L94:'L91',L97:'L96-2',L104:'L103',L107:'L106',L108:'L106',L109:'L34',L114:'L37',L116:'L117','R-CUSTOMS_4':'R-CUSTOMS_2'}
 assert.deepEqual(rows.filter(v=>v.deleted85).map(v=>v.key).sort().join(),Object.keys(expected).sort().join())
 for(const [i,v] of rows.entries()){
  if(!v.deleted85)continue
  const q=v.job[0],k=expected[v.key]
  for(const list of [search(q),search(q,docOf81(v.key)),reader.lookup(q).map(n=>rows[n].key)]){
   assert.equal(list[0],k,q)
   assert.ok(list.includes(v.key),q)
  }
  const direct=v.regulation?v.title:v.source
  assert.equal(search(direct)[0],v.key,direct)
  assert.equal(reader.lookup(direct)[0],i,direct)
 }
 for(const k of ['L98','L98-1']){
  assert.equal(site.by84[k].deleted85,false)
  assert.equal(search(site.by84[k].job[0])[0],k)
 }
 assert.equal(search('館藏數位化','',false)[0],'L48')
 assert.equal(search('館藏數位化','L',false)[0],'L48')
 assert.ok(!search('館藏數位化','',true,'O').includes('L48'))
 assert.ok(!search('館藏數位化','R-CMO').includes('L48'))
 for(const q of ['已刪除','刪除條文']){
  assert.deepEqual([...search(q)].sort(),Object.keys(expected).sort())
  assert.deepEqual([...reader.lookup(q)].map(n=>rows[n].key).sort(),Object.keys(expected).sort())
 }
 for(const v of rows.filter(v=>v.regulation&&v.key===v.docId)){
  assert.equal(search(v.area)[0],v.key,v.area)
  assert.equal(rows[reader.lookup(v.area)[0]].key,v.key,v.area)
 }
 assert.equal(search('第６８條')[0],'L68')
 assert.equal(search('第68條 已刪除')[0],'L68')
})
test('一般主題、權利名稱與相似案例不被特別規定或沿革標題搶先',()=>{
 for(const [q,k] of Object.entries({'館藏 數位化':'L48','館藏數位化？':'L48','圖書館影印':'L48','公開傳輸':'L26-1','重製':'L22','改作':'L28','資料刪除':'R-DATA_10','申請著作權':'L10','著作權期限':'L30','報案':'L103','製版權':'L79'})){
  assert.equal(site.search(q)[0],k,q)
  assert.equal(site.library84[site.reader.lookup(q)[0]]?.key,k,q)
 }
})
test('關鍵字首筆符合提問情境',()=>{
 for(const [q,k] of [['公開傳輸與公開播送 名詞區別','L3'],['詞曲作者 真名或藝名 標示選擇','L16'],['館藏影本能否提供給研究者','L48'],['公司請配樂師作曲，著作權歸誰','L12'],['音樂服務讓人自行挑歌試聽','L26-1'],['頻道固定時段播出','L24'],['公版樂譜能否自由使用','L43'],['雲端歌庫 資訊儲存 免責','L90-7']])assert.equal(site.search(q)[0],k,q);
});
test('既有 400 題只驗證關鍵字首筆，保留原始比較資料',()=>{
 // 不執行 verify-search.py，避免啟動語意模型。只讀既有題目與關鍵字欄。
 const cases=[...fs.readFileSync('verify-search.py','utf8').matchAll(/^\['([^']*)', \[\[(?:'([^']*)')?/gm)];
 assert.equal(cases.length,400);
 const updated=new Map([
  ['我們把試聽帶放到會員網站供大家自行挑時間聽，這項網路利用屬於什麼權利？','L26-1'],
  ['公司請配樂師替新節目作曲，沒有書面約定，著作權該歸誰？','L12'],
  ['音樂服務推出聽眾自行挑歌的試聽頁，這樣播放要談什麼權利？','L26-1'],
  ['詞曲作者 真名或藝名 標示選擇','L16'],
  ['配樂服務讓使用者自行挑歌放來聽，這樣播放該清哪一種權利？','L26-1'],
  ['節目頻道固定時段播出背景歌曲，聽眾不能挑時間，應該取得什麼播放權？','L24'],
  ['三人合寫一首歌，夥伴突然拋棄自己的部分，剩下的人要怎麼接手？','L40'],
  ['公版樂譜 經濟權利消滅 自由使用','L43']
 ]);
 for(const [,q,old] of cases)assert.equal(site.search(q)[0],updated.get(q)??old,q);
});

// Exercise the actual SW handlers against a private, in-memory CacheStorage.
test('離線重開、快取更新失敗、398 筆離線全文搜尋及閱讀',async()=>{
 const scope='http://127.0.0.1:8785/preview/',handlers={},saved=new Map(),brand=JSON.parse(fs.readFileSync('brand.json'));
 const key=r=>r.url.split('#')[0].slice(scope.length);
 let mode='ok',calls=0,activated=false,full=false;
 async function fetch(r){
  calls++;
  const file=key(r)||'index.html';
  if(mode==='down')throw Error('offline');
  if(mode==='503'||(mode==='partial'&&file==='documents.js'))return new Response('',{status:503});
  return new Response(brand[file]?Buffer.from(brand[file],'base64'):fs.readFileSync(file==='assets/ort.js'?'../offline-assets/ort.js':file));
 }
 const cache={
  async addAll(requests){
   const batch=await Promise.all(requests.map(async r=>{
    const res=await fetch(r);
    if(!res.ok)throw Error('incomplete');
    return [key(r),res];
   }));
   for(const [file,res] of batch)saved.set(file,res);
  },
  async match(r){return saved.get(key(r))?.clone()},
  async put(r,res){if(full)throw Error('quota');saved.set(key(r),res)}
 };
 const deleted=[];
 const caches={async open(){return cache},async keys(){return ['copyright-085-local5','other']},async delete(k){deleted.push(k)}};
 const self={registration:{scope},navigator:{onLine:true},clients:{claim(){}},skipWaiting(){activated=true},addEventListener:(n,h)=>handlers[n]=h};
 vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{self,caches,fetch,Request,URL});
 function fire(type,path='',method='GET'){
  let pending;
  const capture=p=>pending=p;
  handlers[type]({request:new Request(new URL(path,scope),{method}),waitUntil:capture,respondWith:capture});
  return pending;
 }
 mode='partial';
 await assert.rejects(fire('install'),/incomplete/);
 assert.ok(!activated&&!saved.size&&!deleted.length);
 mode='ok';
 await fire('install');
 assert.ok(activated);
 await fire('activate');
 assert.deepEqual(deleted,['copyright-085-local5']);
 for(const path of ['api/ask','?q=test','app.js?q=test','https://example.org/app.js','model.onnx'])
  assert.equal(fire('fetch',path),undefined);
 assert.equal(fire('fetch','app.js','POST'),undefined);
 assert.ok(![...saved.keys()].some(k=>/onnx|wasm|vec\.bin/.test(k)));
 full=true;
 assert.ok((await fire('fetch','app.js')).ok);
 mode='503';
 assert.ok((await fire('fetch','documents.js')).ok);
 mode='down';
 const page=await (await fire('fetch','#/sources')).text();
 assert.equal(page,fs.readFileSync('index.html','utf8'));
 self.navigator.onLine=false;
 const before=calls,files=new Map();
 for(const file of saved.keys())files.set(file,await (await fire('fetch',file)).text());
 assert.equal(before,calls);
 assert.equal(files.get('index.html'),page);
 for(const [,src] of page.matchAll(/<script[^>]+src="([^"]+)"/g))assert.ok(files.has(src.replace(/^\.\//,'')),src);
 const offline=regression85(file=>files.get(file));
 assert.deepEqual([...offline.keys],[...site.keys]);
 verifyReading85(offline);
 verifySearch85(offline);
});

test('版本化建置隔離快取，安裝失敗保留舊版，成功後離線只讀同版檔案',async()=>{
 const workflow=fs.readFileSync('.github/workflows/pages.yml','utf8');
 const sw=fs.readFileSync('sw.js','utf8'),tag=sw.match(/const version='([^']+)'/)[1];
 assert.ok(workflow.includes('s|'+tag+'|copyright-$ver|g" dist/sw.js dist/app.js'));
 assert.ok(app.includes("const edition85='"+tag+"'"));
 const names=workflow.match(/for name in ([\w ]+); do\s+sed -i "s\|\$\{name\}/)[1].split(' ');
 const scope='https://example.org/preview/',old='copyright-084000000001',ver='085000000002',next='copyright-'+ver;
 const versioned=s=>names.reduce((text,n)=>text.replaceAll(n+'.js',n+'.js?v='+ver),s.replaceAll(tag,next));
 const page=versioned(fs.readFileSync('index.html','utf8'));
 const stores=new Map([[old,new Map([['index.html','old']])],['other',new Map()]]),handlers={};
 assert.ok(!workflow.includes('./sw.js?v='));
 assert.ok(app.includes("register('./sw.js',{updateViaCache:'none'})"));
 let broken=true,stale=false,waiting=true,network=0;
 const caches={
  async keys(){return [...stores.keys()]},
  async delete(k){return stores.delete(k)},
  async open(k){
   assert.equal(k,next);
   if(!stores.has(k))stores.set(k,new Map());
   const store=stores.get(k);
   return {
    async addAll(requests){
     const batch=new Map();
     for(const r of requests){
      assert.equal(r.cache,'reload');
      const path=r.url.slice(scope.length);
      if(broken&&path.startsWith('regulations85.js'))throw Error('interrupted');
      batch.set(path,path===''||path==='index.html'?new Response(stale?'old':page):path);
     }
     for(const entry of batch)store.set(...entry);
    },
    async match(r){const hit=store.get(r.url.split('#')[0].slice(scope.length));return hit instanceof Response?hit.clone():hit}
   };
  }
 };
 const moved=[];
 const windows=[scope,scope+'index.html',scope+'#/documents/L11',scope+'api/admin',scope+'?q=test'].map(url=>({url,async navigate(to){moved.push(to)}}));
 const self={registration:{scope},navigator:{onLine:true},clients:{claim(){},async matchAll(){return windows}},skipWaiting(){waiting=false},addEventListener:(n,h)=>handlers[n]=h};
 vm.runInNewContext(versioned(sw),{self,caches,URL,Request,fetch(){network++;throw Error('network')}});
 function send(event,file=''){
  let pending;
  const capture=p=>pending=p;
  handlers[event]({request:new Request(new URL(file,scope)),respondWith:capture,waitUntil:capture});
  return pending;
 }
 await assert.rejects(send('install'),/interrupted/);
 assert.ok(waiting&&stores.get(old).get('index.html')==='old'&&!stores.get(next).size);
 broken=false;stale=true;
 await assert.rejects(send('install'),/Inconsistent release/);
 assert.ok(waiting&&stores.has(old)&&!moved.length);
 stale=false;
 await send('install');
 assert.ok(!waiting&&stores.has(old));
 await send('activate');
 assert.ok(!stores.has(old)&&stores.has('other'));
 assert.deepEqual(moved,[scope,scope+'index.html']);
 await send('activate');
 assert.equal(moved.length,2);
 for(const path of ['#/search','#/sources','index.html#/documents/L68'])assert.equal(await (await send('fetch',path)).clone().text(),page);
 for(const name of names){
  const file=name+'.js?v='+ver;
  assert.ok(page.includes(file));
  assert.equal(await send('fetch',file),file);
  assert.equal(send('fetch',name+'.js?v=084000000001'),undefined);
 }
 assert.equal(network,0);
});

test('舊版未回覆時切換服務，重試新快取並區分缺件與異版',async()=>{
 const service=new EventTarget(),status={}
 const start=app.indexOf(' const edition85='),end=app.indexOf(" addEventListener('offline',checkOffline85)",start)
 assert.ok(start>0&&end>start)
 const check=vm.runInNewContext(app.slice(start,end)+';checkOffline85',{navigator:{serviceWorker:service},offlineStatus85:status,MessageChannel,setTimeout,clearTimeout})
 const worker=(complete,version=app.match(/const edition85='([^']+)'/)[1])=>({postMessage(type,[port]){port.postMessage({complete,version});port.close()}})
 service.controller={postMessage(type,[port]){
  service.controller=worker(true)
  service.dispatchEvent(new Event('controllerchange'))
  port.close()
 }}
 assert.equal(await check(),true)
 assert.match(status.textContent,/已可離線/)
 service.controller=worker(false)
 assert.equal(await check(),false)
 assert.match(status.textContent,/未完成/)
 service.controller=worker(true,'other')
 assert.equal(await check(),false)
 assert.match(status.textContent,/版本已變更/)
})

test('小測驗每題有唯一正解、解析及可離線閱讀的官方依據',()=>{
 const script=fs.readFileSync('quiz85.js','utf8');
 const sets=vm.runInNewContext(script.split('\n;(()=>')[0]+'\nquizSets85');
 assert.deepEqual(Array.from(sets,s=>s.items.length),[30,30]);
 const seen=new Set();
 for(const {items} of sets)for(const {question,options,answer,why,refs} of items){
  assert.ok(question&&!seen.has(question),question);
  seen.add(question);
  assert.equal(options.length,3);
  assert.equal(new Set(options).size,3);
  assert.ok(Number.isInteger(answer)&&options[answer]&&why&&refs.length,question);
  for(const k of refs){
   assert.ok(site.by84[k]?.source&&site.D[k]?.raw&&k!=='X3',k);
   assert.ok(['law.moj.gov.tw','www.tipo.gov.tw'].includes(new URL(site.D[k].u).hostname));
  }
 }
});

test('換題只替換未作答的當前題，同輪不重複，不影響計分和錯題練習',()=>{
 const source=fs.readFileSync('quiz85.js','utf8').split('\n;(()=>')[0]
 const {sets,draw,swap,score,retry}=vm.runInNewContext(source+'\n;({sets:quizSets85,draw:quizRound85,swap:quizSwap85,score:quizScore85,retry:quizRetry85})')
 for(const {items:bank} of sets){
  const round=draw(bank),seen=new Set(round.items)
  for(let i=0;i<5;i++){
   const before=[...round.items]
   for(let n=0;n<5;n++){
    assert.equal(swap(round),true)
    const current=round.items[i]
    assert.ok(bank.includes(current)&&!seen.has(current))
    seen.add(current)
    assert.equal(round.index,i)
    assert.equal(score(round),20*i)
    assert.deepEqual([...round.items],before.map((q,j)=>i===j?current:q))
   }
   if(i===4)assert.equal(swap(round),false)
   round.picks.push((round.items[i].answer+(i===4?1:0))%3)
   assert.equal(swap(round),false)
   round.index++
  }
  assert.equal(seen.size,30)
  assert.equal(score(round),80)
  assert.equal(swap(round),false)
  const review=retry(round)
  assert.equal(swap(review),false)
  assert.deepEqual([...review.items],[round.items[4]])
  assert.equal(draw(bank).reserve.length,25)
 }
})

test('兩組各 30 題，同輪抽五題不重複，保留題庫與原始分數',()=>{
 const source=fs.readFileSync('quiz85.js','utf8').split('\n;(()=>')[0]
 const {sets,draw,score,retry}=vm.runInNewContext(source+'\n;({sets:quizSets85,draw:quizRound85,score:quizScore85,retry:quizRetry85})')
 for(const {items:bank} of sets){
  const snapshot=JSON.stringify(bank)
  const seen=new Set()
  for(let i=0;i<bank.length;i++){
   const round=draw(bank,()=>(i+.5)/bank.length)
   assert.equal(round.items[0],bank[i])
   seen.add(round.items[0])
   assert.equal(round.items.length,5)
   assert.equal(new Set(round.items).size,5)
   assert.ok(round.items.every(q=>bank.includes(q)))
   assert.equal(score(round),0)
   for(const [j,q] of round.items.entries()){
    round.picks.push(q.answer)
    assert.equal(score(round),20*(j+1))
   }
   round.picks[1]=(round.picks[1]+1)%3
   round.picks[4]=(round.picks[4]+2)%3
   const review=retry(round)
   assert.deepEqual([...review.items],[round.items[1],round.items[4]])
   review.picks.push(review.items[0].answer,round.picks[4])
   const last=retry(review)
   assert.equal(last.original,round)
   assert.equal(last.items.length,1)
   last.picks.push(last.items[0].answer)
   for(const state of [round,review,last])assert.equal(score(state),60)
  }
  assert.equal(seen.size,30)
  assert.equal(JSON.stringify(bank),snapshot)
 }
})
