;(()=>{
const el=n=>document.getElementById(n+'60'),a=el('ai'),t=el('thread'),q=el('q'),panel=el('docs'),send=el('send'),status=el('status'),right=el('right')
let texts=[];let prev='',used=0,busy=false,ticket=0,halt=0,turns=[],controller
const title=k=>({L:'著作權法',G:'智慧局指引',S:'智慧局函釋'}[k[0]]+D[k].t)
function qaPack(q,ks,phase=5){
 let ids=ks.slice(0,3)
 if(phase===0)return {ids,body:{q,docs:ids.map(k=>(title(k)+' '+D[k].raw).slice(0,620))}}
 const root=ids[0]
 // Resolve express cross-references and preserve competing candidates.
 if(root==='L46')ids=['L46','L44','L64']
 else if(root==='L34'&&!ids.includes('L33'))ids[2]='L33'
 else if(root==='L52'&&!ids.includes('L64'))ids[2]='L64'
 ids=ids.filter(Boolean)
 const docs=ids.map(k=>{
 const name=title(k)+' '
 let text=D[k].raw
 if(k==='L37'&&!/集管|集體管理|伴唱|再公開|刑事|第七章/.test(q))text=text.split('有下列情形')[0]+'〔節錄〕'
 if(text.length>600){

 const parts=text.split(/(?<=。) |(?= [一二三四五六七八九十]+、)/)
 const pairs=[...new Set(Array.from(q.matchAll(/(?=([一-鿿]{2}))/g),x=>x[1]))]
 const ranked=parts.map((x,i)=>({x,i,n:pairs.filter(w=>x.includes(w)).length})).sort((a,b)=>b.n-a.n)
 let chosen=[],left=585-name.length
 for(let p of ranked)if(p.x.length<=left){chosen.push(p);left-=p.x.length+2}
 if(chosen.some(p=>p.n))text='〔節錄〕'+chosen.sort((a,b)=>a.i-b.i).map(p=>p.x).join('…')
 }
 return (name+text).slice(0,620)
 })
 const hint=({L46:'交代準用限制與出處。',L15:'說明推定須因行使或利用而公開。',L26:'報酬、表演人及詞曲權利分開。',L11:'區分著作人與財產權人。',L12:'區分作者、財產權及出資人利用。',L29:'製作人身分不明則附條件。','L40-1':'明說須誰同意。','L26-1':'區分錄音與影片。'}[root]||'')
 return {ids,body:{q:q.slice(-328)+'\n答覆要求：只選直接適用的法源，順序不代表適用性。先正面回答所問，再寫必要要件與例外，保留原文主詞與否定方向。限80字附[序號]，不列項次、不延伸未問的行為或無關例外。'+hint,docs}}
}
function qaReview(answer,ids,q){
 const markers=Array.from(answer.matchAll(/\[([\d,，、 ]+)\]/g)).flatMap(m=>m[1].split(/[,，、]/).map(Number))
 const alerts=[]
 if(!markers.length||markers.some(n=>!ids[n-1]))alerts.push('找不到完整的引用編號')
 if(!markers.includes(1))alerts.push('未引用首筆資料')
 if(/無法判|資料不足|未提及|未提供|無法確認/.test(answer))alerts.push('已有資料可能不足')
 if(ids[0]==='L46'&&!/有害|損害|利益/.test(answer))alerts.push('另核對第 44 條但書')
 if(ids[0]==='L15'&&/推定/.test(answer)&&!/(因|行使).{1,25}公開發表/.test(answer))alerts.push('核對推定同意公開發表的前提')
 if(/日本|海外|美國|國外|境外|全球/.test(q))alerts.push('台灣法源無法單獨判定境外法律')
 if(/第\s*\d+\s*條/.test(answer))for(const m of answer.matchAll(/第\s*(\d+)\s*條(?:之\s*(\d+))?/g))if(!ids.includes('L'+m[1]+(m[2]?'-'+m[2]:'')))alerts.push('答案提及引用清單外的條文')
 return [...new Set(alerts)]
}

const cite=(i,j,label)=>'<button data-turn="'+i+'" data-ref="'+j+'">'+esc(label)+'</button>'
function display(i,j,open=true,brief=false){
 const ids=turns[i],k=ids[j],d=D[k]
 if(open)right.classList.add('open60')
 panel.innerHTML='<div class="aRow">'+ids.map((v,n)=>cite(i,n,'['+(n+1)+'] '+(short[v]||D[v].t.slice(0,16)))).join('')+'</div><p><small>第 '+(i+1)+' 輪　／　資料 ['+(j+1)+']</small></p><h2>'+esc(title(k))+'</h2>'+source51(k)+'<p><button id="raw60">官方原文</button> '+(plain[k]?'<button id="brief60">白話摘要</button>':'')+'</p><small>'+esc(d.g)+'</small>'+(brief?'<p>'+esc(plain[k])+'</p><small>編輯摘要</small>':d.h)+'<div class="tip60">請核對適用版本及生效日。模型每份最多讀取 620 字元。部分段落有節錄。</div><details><summary>查看實際送給 AI 的文字</summary><pre>'+esc(texts[i][j])+'</pre></details><div></div>'
 panel.querySelector('[data-ref="'+j+'"]').className='fill60'
 el(brief?'brief':'raw').className='fill60'
 el('raw').onclick=()=>display(i,j);if(el('brief'))el('brief').onclick=()=>display(i,j,true,true)
 panel.scrollTop=0
}
function resetAI(){
 lawKey='';ticket++;controller?.abort();prev='';turns=[];texts=[];q.value='';el('ver').disabled=q.readOnly=busy=send.disabled=false;status.textContent='';send.textContent='預覽問題 ↑';right.classList.remove('open60')
 t.innerHTML='<small>詞曲版權　／　情境查詢</small><h2>想釐清哪一項權利？</h2><div class="aRow">'+['品牌付錢請自由音樂人寫廣告歌，沒簽歸屬條款，誰有版權？','用 AI 翻唱歌曲並上傳網路，會侵權嗎？','只有台灣的授權，能在日本發行嗎？'].map(x=>'<button data-eg>'+x+'</button>').join('')+'</div><p class="tip60">AI 可能漏掉例外或引錯法條。請點選 [1] 等標記核對原文，重大案件應另洽專業人士。</p>'
 panel.innerHTML='<h2>點選回答中的引用編號</h2>這裡會同步顯示著作權法、指引或函釋。<p>可切換白話摘要，或另開官方網站查證。</p>'
}
function lookup(x,c='',m=2){
 const old={reading,query,topic,method,expanded,sources53,answerQuery56,answer56}
 try{reading=false;query=x;topic=0;method=m;expanded=true;sources53='LGS';answerQuery56=x;answer56=c;filter()
 return {ids:results.slice(0,3),ask:ask56}}
 finally{({reading,query,topic,method,expanded,sources53,answerQuery56,answer56}=old);filter()}
}
a.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(!busy&&b.hasAttribute('data-eg')){q.value=b.textContent;q.focus()}if(b.hasAttribute('data-ref'))display(+b.dataset.turn,+b.dataset.ref)}
$('#help').onclick=()=>document.querySelector('dialog:not([id])').showModal();
const auth=el('auth'),userArea=el('user'),confirm7=el('confirm'),confirmText=el('toSend')
let signed=false,googleLoaded,lawKey='',authEpoch=0
const post=(url,body)=>fetch('/api/'+url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
function markIn(){
 signed=true;auth.textContent='個人帳號已登入';userArea.innerHTML='<button id="logout60">登出</button>'
 el('logout').onclick=async()=>{
  try{const r=await post('logout',{});if(!r.ok)throw Error();resetAI();signed=false;window.google?.accounts.id.disableAutoSelect();checkUser()}
  catch{auth.textContent='登出失敗，請重試'}
 }
}
async function checkUser(){
 const seq=++authEpoch
 signed=false;auth.textContent='確認登入狀態…';userArea.replaceChildren()
 try{
  const response=await fetch('/api/session',{cache:'no-store'})
  if(response.status===503){auth.textContent='AI 登入尚未開通。可在本機預覽問題和法源，不會傳送或計費。';return}
  if(!response.ok)throw Error()
  const data=await response.json()
  if(seq!==authEpoch)return
  if(data.loggedIn){markIn();return}
  auth.textContent='僅限已授權的 Google 帳號。登入效期 30 天。'
  await(googleLoaded??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=ok;s.onerror=no;document.head.append(s)}))
  if(seq!==authEpoch)return
  google.accounts.id.initialize({client_id:data.client,nonce:data.nonce,auto_select:false,callback:async({credential})=>{
   try{const r=await post('login',{credential});if(!r.ok)throw Error();markIn();q.focus();status.textContent='已登入，請確認問題後送出。'}
   catch{status.textContent='帳號未獲授權或驗證逾時，請重新登入。';checkUser()}
  }})
  google.accounts.id.renderButton(userArea,{theme:'outline',size:'medium',text:'signin_with',locale:'zh_TW'})
 }catch{googleLoaded=null;auth.textContent='無法連線至登入服務，仍可查詢本機文件。';userArea.innerHTML='<button id="retry60">重新連線</button>';el('retry').onclick=checkUser}
}
function approve7(asked,body){
 confirmText.textContent=asked+'\n\n'+body.docs.map((x,i)=>'['+(i+1)+'] '+x).join('\n\n')
 const action=confirm7.querySelector('.fill60')
 action.hidden=!signed;action.style.display=signed?'':'none'
 confirm7.querySelector('b').textContent=signed?'確認送出內容':'本機預覽 · 尚未送出'
 confirm7.querySelector('small').textContent=signed?'確認後會把問題及以下法源送至 Cloudflare Workers AI，附上回答格式要求，並使用免費額度。':'登入後才能請 AI 回答。以下是本機搜尋選出的法源與送出內容，未使用 AI 額度。'
 confirm7.returnValue='';confirm7.showModal()
 return new Promise(resolve=>confirm7.addEventListener('close',()=>resolve(signed&&confirm7.returnValue==='ok'),{once:true}))
}
window.askLaw7=k=>{
 if(busy)return
 resetAI();el('launch').click();lawKey=k;q.value='關於'+title(k)+'，';q.focus()
}
a.addEventListener('close',()=>{if(location.hash==='#/ai')history.replaceState(null,'',reading?'#/documents/'+(key||'L'):'#/search')})

async function askAI(x,cond='',skip=false,replay=null){
 if(busy||!x)return; 
 if(Date.now()<halt){status.textContent='免費額度或頻率受限，請先返回本機查詢。';return}
 let id=++ticket;el('ver').disabled=q.readOnly=busy=send.disabled=true;status.textContent='正在本機比對三份文件…'
 const full=replay?.full??((prev?prev.slice(-205)+'。追問：':'')+x)
 try{
 let m=2
 if(!cache.has(full))try{await encode(full)}catch{m=0}
 if(id!==ticket)return
 const {ids:found,ask}=lookup(full,cond,m)
 if(ask&&!skip&&!cond){
 status.innerHTML='<small>'+esc(ask[2])+'</small><div class="aRow"></div>'
 for(const v of [...Object.keys(ask[3]),'先看一般回答']){let b=document.createElement('button');b.textContent=v;b.onclick=()=>askAI(q.value.trim(),v==='先看一般回答'?'':v,true);status.lastChild.append(b)}return}
 if(lawKey)found.splice(0,found.length,...[...new Set([lawKey,...found])].slice(0,3));if(!found.length){status.textContent='查無足夠法源，未呼叫 AI。請加上使用方式或權利類型。';return}
 const asked=(full+(cond?'。條件：'+cond:'')).slice(-450)
 if(!signed){status.textContent='僅供預覽，未送出。'}
 const ver=+el('ver').value
 const {ids,body}=qaPack(asked,found,ver)
 if(!await approve7(asked,body)||id!==ticket){status.textContent='未送出。';return}
 status.textContent='已找到 '+ids.length+' 段資料，正在產生回答…'
 controller=new AbortController();const pending=controller;setTimeout(()=>pending.abort(),95000)
 const res=await fetch('/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:controller.signal})
 if(res.status===401||res.status===403){checkUser();status.textContent='請重新登入，問題已保留。';return}
 if(id!==ticket)return
 if(res.status===429){halt=Date.now()+60000;status.textContent='已停止請求。頻率受限請稍後再試，若日額用完請等台灣時間上午 8 點重置。可返回本機搜尋。';return}
 if(!res.ok)throw Error()
 const data=await res.json();if(id!==ticket)return
 if(!data.answer)throw Error()
 texts.push(body.docs)
 const flags=qaReview(data.answer,ids,asked)
 const audit=flags.length?'<div class="tip60">需核對 · '+esc(flags.join('、'))+'</div>':'<div class="audit">引用編號可對照 · 仍須確認適用條件</div>'
 const i=turns.push(ids)-1,n=Number(data.usage?.neurons)||0;used+=n;el('cost').textContent='本頁累計 '+used.toFixed(1)+' Neurons'
 let first=-1,bad=false
 const html=esc(data.answer).replace(/\[(\d+(?:[,，、]\s*\d+)+)\]/g,(_,v)=>v.split(/[,，、]\s*/).map(n=>'['+n+']').join('')).replace(/\[(\d+)\]/g,(s,v)=>{if(!ids[v-1]){bad=true;return '〔引用待核〕'}if(first<0)first=v-1;return cite(i,v-1,s)})
 const block=document.createElement('div');block.className='turn60';block.innerHTML='<div class="bubble">'+esc(x+(cond?' · '+cond:''))+'</div><small>✦ '+(ver?'V0.6.5':'V0.6')+'　·　'+n.toFixed(1)+' Neurons　·　'+(m?'混合搜尋':'關鍵字備援')+'</small><div class="reply">'+html+'</div>'+audit+'<small>送給模型的資料</small><div class="aRow">'+ids.map((k,j)=>cite(i,j,'['+(j+1)+'] '+title(k).slice(0,20))).join('')+'</div>'
 const compare=document.createElement('button')
 compare.textContent=ver?'用原版重問':'用新版重問'
 compare.style.marginTop='12px'
 compare.onclick=()=>{if(busy)return;el('ver').value=ver?'0':'5';q.value=x;prev='';askAI(x,cond,true,{full})}
 block.append(compare)
 for(const withSrc of [false,true]){
  let btn=document.createElement('button');btn.textContent=withSrc?'連法源複製':'複製回答';btn.style.margin='5px 0 0 5px'
  btn.onclick=()=>copy7(btn,data.answer+(withSrc?'\n\n'+ids.map((k,j)=>'['+(j+1)+'] '+title(k)+' '+D[k].u).join('\n'):''))
  block.append(btn)
 }
 compare.title='會再使用一次免費額度';t.append(block);t.scrollTop+=block.getBoundingClientRect().top-t.getBoundingClientRect().top-10;display(i,Math.max(0,first),false)
 prev=asked;q.value='';status.textContent='';send.textContent='接續追問 ↑'
 }catch{if(id===ticket)status.textContent='連線或 AI 回答失敗，問題已保留。請稍後再試，或返回本機查詢。'}
 finally{if(id===ticket)el('ver').disabled=q.readOnly=busy=send.disabled=false}
}
el('launch').onclick=()=>{if(!a.open)a.showModal();history.replaceState(null,'','#/ai');checkUser();if(!prev&&!q.value&&!reading)q.value=input.value;q.focus()}
el('back').onclick=()=>a.close();el('new').onclick=resetAI;el('hide').onclick=()=>right.classList.remove('open60')
q.oninput=()=>{if(!busy){status.textContent='';if(lawKey&&!q.value.includes(title(lawKey)))lawKey=''}};send.onclick=()=>askAI(q.value.trim())
q.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter')send.click()}
resetAI()
})()

