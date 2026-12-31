// 獨立清單頁與查詢、閱讀共用資料。篩選留在目前瀏覽紀錄，不寫進分享網址。
(()=>{
 const route='#/sources', title=document.title;
 const page=document.createElement('section');
 page.id='sourcesPage85';
 page.hidden=true;
 page.setAttribute('role','main');
 page.setAttribute('aria-labelledby','catalogTitle85');
 page.innerHTML=`<div class="wrap85">
  <div class="heading85"><h2 tabindex="-1" id="catalogTitle85">官方法源清單</h2>
   <input type="search" id="catalogQuery85" aria-label="搜尋法源" placeholder="搜尋名稱、案號、內容或機關">
  </div>
  <p>依七大類查找法源。摘要為編輯整理，法規內容與施行狀態請以官方原文為準。各份文件均可閱讀，新增法源另提供逐條導讀及相關著作權法對照。</p>
  <div id="catalogFilters85" role="group" aria-label="來源類別"></div>
  <div class="status85"><strong id="catalogCount85" role="status"></strong><label><input type="checkbox" id="onlyNew85">只看本次新增（${regulations85.length}）</label><button id="resetCatalog85">清除篩選</button></div>
  <div id="catalogRows85"></div>
 </div>`;
 main.after(page);
 document.getElementById('sourceTotal85').textContent=catalog85.length;
 const style=document.createElement('style');
 style.textContent=`
 body.sources85{display:flex;flex-direction:column;height:100dvh;overflow:hidden}
 .sources85>header{flex:none}
 .sources85>main{display:none}
 .sources85 :is(#qa,#read).on{border-color:transparent;color:inherit}
 #sourcesPage85{overflow:auto;flex:1;min-height:0;color:var(--ink);scrollbar-gutter:stable}
 .wrap85{width:92%;margin:auto;padding:32px 0 64px}
 @media(min-width:831px){#sourcesPage85{scrollbar-gutter:stable both-edges}#sourcesPage85 .wrap85{width:var(--desktopWidth85)}}
 .heading85,.status85,#catalogFilters85,.actions85,.meta85{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
 .heading85,.status85{justify-content:space-between}
 #catalogTitle85{font-size:28px;margin:0;letter-spacing:.04em;outline:none}
 #catalogQuery85{width:min(100%,390px);background:white;border:1px solid #a9bfd3;border-radius:10px;padding:10px 14px}
 .wrap85>p{color:#47647d;font-size:15px;margin:10px 0 22px}
 #catalogFilters85 button,.actions85 button,.actions85 a{font-weight:550;background:white;border:1px solid #bdcfdf;border-radius:9px;padding:7px 14px}
 .actions85 :is(a,button):hover{background:#e8f2fc}
 #catalogFilters85 [aria-pressed=true]{background:#416788;color:white;border-color:#416788}
 .status85 label{display:flex;align-items:center;gap:6px;cursor:pointer;margin-left:auto}
 .status85 input{width:18px;height:18px;accent-color:#416788}
 #catalogFilters85{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
 #catalogFilters85 button{display:flex;justify-content:space-between;align-items:center;gap:4px}
 #catalogFilters85 span{font-variant-numeric:tabular-nums;opacity:.85}
 .status85{margin:18px 0 8px;min-height:42px}
 #resetCatalog85{color:#315e85;text-decoration:underline;text-underline-offset:4px}
 #catalogRows85{background:white;border:1px solid var(--line);border-radius:14px;overflow:hidden}
 #catalogRows85 article{display:grid;grid-template-columns:1fr auto;gap:20px;padding:22px 26px;align-items:center}
 #catalogRows85 article+article{border-top:1px solid var(--line)}
 #catalogRows85 h3{font-size:19px;margin:7px 0 4px;line-height:1.5}
 #catalogRows85 p{color:#465f76;margin:0;overflow-wrap:anywhere}
 .meta85{font-size:14px;color:#526d86;gap:6px 12px}
 .meta85 b,.meta85 em{background:#e8f2fc;color:#315b83;padding:2px 9px;border-radius:6px;font-style:normal}
 .meta85 em{background:#ffebdf;color:#8b4020}
 .actions85{font-size:15px;gap:8px}
 .actions85 a,.actions85 button{padding:8px 11px;color:#345d80}
 .actions85 button[data-read85]{background:#42688b;border-color:#42688b;color:white}
 #catalogFilters85 button:hover,.actions85 button[data-read85]:hover{background:#285071;border-color:#42688b;color:white}
 .actions85{max-width:300px}
 .actions85 button[data-read85][data-related85]{background:#edf5fc;color:#254e72;border-color:#c3d7e7}
 .empty85{text-align:center;padding:50px 14px}
 @media(min-width:801px){
  .wrap85>p,#catalogRows85 h3{text-wrap:balance}
  #catalogRows85 p{text-wrap:pretty}
  #catalogRows85 article>div{min-width:0}
  #catalogRows85 h3{overflow-wrap:anywhere}
  #catalogFilters85 button,.actions85 :is(button,a),.meta85 :is(b,em){white-space:nowrap}
  .actions85{width:310px;max-width:100%}
 }
 @media(max-width:1000px){
  #catalogRows85 article{grid-template-columns:100%;gap:13px;padding:18px}
  #catalogFilters85{font-size:14px;gap:6px}
  #catalogFilters85 button{padding:9px 7px}
 }
 @media(max-width:800px){
  #catalogFilters85{grid-template-columns:repeat(2,minmax(0,1fr))}
  .status85{font-size:14px;gap:4px}
  .status85 label{margin-left:0}
  #resetCatalog85{padding:5px}
  .wrap85{padding:18px 0 42px}
  #catalogTitle85{font-size:23px}
  #catalogQuery85{width:100%}
  .wrap85>p{font-size:14px;margin-bottom:14px;text-wrap:pretty}
  #catalogFilters85{gap:7px;font-size:14px}
  #catalogFilters85 button{padding:8px 6px}
  #catalogFilters85 span{font-size:13px}
  .actions85{font-size:14px;gap:6px}
  .actions85 a,.actions85 button{padding:9px 7px}
  #catalogRows85 article{padding:15px 12px}
  #catalogRows85 h3{font-size:18px;text-wrap:balance;overflow-wrap:anywhere}
  .actions85 :is(a,button),.meta85 :is(b,em){white-space:nowrap}
  #catalogFilters85 button{min-height:42px;line-height:1.4}
  #catalogFilters85 span{flex:none}
  #sourcesPage85{scrollbar-gutter:auto}
  .status85{margin-top:8px}
 }
 @media(max-width:365px){
  #catalogFilters85{gap:6px}
  #catalogFilters85 button{font-size:13px;padding:8px 5px;gap:2px}
  .actions85{gap:5px}
  .actions85 :is(a,button){padding-inline:6px}
  .meta85{gap:5px 8px}
 }`;
 document.head.append(style);

 const query=page.querySelector('#catalogQuery85'),filters=page.querySelector('#catalogFilters85');
 const rows=page.querySelector('#catalogRows85'),reset=page.querySelector('#resetCatalog85');

 const categories=['全部',...Object.values(groups85)];
 filters.innerHTML=categories.map(t=>`<button data-cat85="${t}">${t} <span>${filterCatalog85(t,false,'').length}</span></button>`).join('');
 const onlyNew=page.querySelector('#onlyNew85');
 let category='全部',position=0;
 function draw(){
  const list=filterCatalog85(category,onlyNew.checked,query.value);
  for(const b of filters.querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.cat85===category);
  reset.hidden=!query.value&&!onlyNew.checked&&category==='全部';
  page.querySelector('#catalogCount85').textContent=`顯示 ${list.length} / ${catalog85.length} 筆官方來源`;
  rows.innerHTML=list.map(x=>`<article><div>
    <div class="meta85"><b>${esc(groups85[x.group])}</b>${x.newRegulation?'<em>新增</em>':''}
    <span>${esc(x.org)}</span><span>${esc(x.date)}</span>${x.no?'<span>案號 '+esc(x.no)+'</span>':''}</div>
    <h3>${esc(x.name)}</h3><p>${esc(x.note)}</p></div>
    <div class="actions85"><button data-read85="${x.k}">${x.k==='X3'?'閱讀整理':'閱讀文件'}</button>
    ${by84[x.k]?`<button data-reader84="${x.k}">查看導讀</button>`:''}
    <a target="_blank" rel="noopener noreferrer" href="${esc(x.url)}">官方原文 ↗</a>
    ${x.newRegulation?`<button data-related85 data-read85="L${x.relatedLaw}">對照著作權法第 ${x.relatedLaw} 條</button>`:''}</div></article>`).join('')||
    '<p class="empty85">找不到符合的來源，請更換關鍵字或清除篩選。</p>';
 }
 function update(){
  draw();
  history.replaceState({catalog:{category,q:query.value,added:onlyNew.checked}},'',route);
 }
 query.oninput=onlyNew.onchange=update;
 filters.onclick=e=>{const button=e.target.closest("button[data-cat85]");if(button){category=button.dataset.cat85;update()}};
 reset.onclick=()=>{category='全部';query.value='';onlyNew.checked=false;update();query.focus()};

 const nav=document.getElementById('catalog85');
 function display(active){
  if(page.hidden!==active)return;
  if(!active)position=page.scrollTop;
  document.body.classList.toggle('sources85',active);
  page.hidden=!active;
  nav.classList.toggle('on',active);
  document.title=active?'官方法源清單｜'+title:title;
  if(active){
   nav.setAttribute('aria-current','page');
   const state=history.state?.catalog;
   if(state&&categories.includes(state.category)){category=state.category;query.value=state.q;onlyNew.checked=state.added}
   draw();
   page.scrollTop=position;
   page.querySelector('h2').focus({preventScroll:true});
  }else nav.removeAttribute('aria-current');
 }
 nav.onclick=()=>{
  if(!page.hidden){page.scrollTop=0;query.focus();return}
  history.pushState(null,'',route);display(true);update();
 };
 // 既有導覽以 replaceState 更新網址，先恢復主畫面供文件定位。
 for(const id of ['qa','read']){
  document.getElementById(id).addEventListener('click',()=>{
   if(page.hidden)return;
   history.pushState(null,'','#/search');display(false);
  },true);
 }
 rows.onclick=e=>{
  const k=e.target.dataset.read85;
  if(k&&D[k]){
   history.pushState({fromCatalog85:true},'','#/documents/'+k);
   display(false);
   startRead(k);
  }
 };
 function sync(){
  if(location.hash===route&&document.getElementById('ai60').open)document.getElementById('ai60').close();
  if(location.hash!==route&&!page.hidden)document.getElementById('reader84').close();
  display(location.hash===route);
 }
 addEventListener('hashchange',sync,true);
 sync();
})();
