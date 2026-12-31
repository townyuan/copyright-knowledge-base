// 「關於工具」沿用主站的搜尋、文件與小助教，不另外維護資料副本。
;(()=>{
 const nav=$('body > header > a'),title=document.title.replace(/^官方法源清單｜/,'')
 const page=document.createElement('section')
 page.id='aboutPage85'
 page.hidden=true
 page.setAttribute('role','main')
 page.setAttribute('aria-labelledby','aboutHeading85')
 main.after(page)
 // 圖稿以原始座標取用插畫。文字、控制項及數字都由網頁排版。
 const art=(box,cls='')=>`<svg class="art85 ${cls}" aria-hidden="true" focusable="false" viewBox="${box}" overflow="hidden"><image href="about-art85.png" width="1024" height="1536"/></svg>`
 const icons={
  stack:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
  file:'M5 2h10l4 4v16H5z M14 2v5h5M8 11h8m-8 4h8m-8 4h5',
  grid:'M2 2h8v8H2z M14 2h8v8h-8z M2 14h8v8H2z M14 14h8v8h-8z',
  light:'M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9z M9 20h6m-5 3h4',
  compare:'M3 3h12v12H3z M15 9h6v12H9v-6',
  job:'M2 7h20v14H2z M8 7V3h8v4M2 12q10 4 20 0M12 13v3',
  alert:'M12 2L1 21h22z M12 9v5m0 3v.3',shield:'M12 2l9 4v5q0 7-9 11-9-4-9-11V6zM8 12l3 3 5-6',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6m0-10v.3'
 }
 const icon=k=>`<svg aria-hidden="true" class="line85" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`
 const steps=[
  ['查問題','輸入問題、案號或條號','qa','135 741 123 110'],
  ['讀文件','逐條閱讀摘要與原文','read','448 741 128 110'],
  ['法源清單','依分類瀏覽官方資料','catalog85','779 741 138 110']
 ]
 const tips=[
  ['file','白話摘要'],['light','舉個例子'],['compare','情境比較'],['job','實務案例'],['alert','常見誤解']
 ]
 const notes=[
  ['stack','資料來源與編輯原則','本工具收錄全國法規資料庫、經濟部智慧財產局等機關公開的法規、函釋、指引與實務說明。白話摘要與情境示例由編輯整理，案例為虛構。各類資料的法律效力不同，可從「法源清單」回到官方原文。'],
  ['shield','搜尋與隱私保護','關鍵字搜尋在你的瀏覽器中進行，搜尋詞不會送到 AI 服務。首次使用請連網，等離線快取完成後，即可在同一瀏覽器搜尋、閱讀。開啟官方外部連結或取得更新仍需要網路。'],
  ['info','使用限制與免責聲明','本工具提供學習與查詢參考。搜尋排序代表內容的相關程度，無法判定個案是否合法。請依事件發生時間核對當時有效的條文、施行日期與授權約定。有具體爭議時，建議諮詢專業人士。']
 ]
 page.innerHTML=`
 <div class="intro85"><div class="bounds85 hero85">
  <div><h2 id="aboutHeading85" tabindex="-1">AI 時代的著作權問題，<br>從理解法規開始。</h2>
  <p>用白話理解法律，從原文確認依據。</p>
  <div class="cta85"><button data-about="qa">開始查問題　→</button><button data-about="catalog85">瀏覽法源清單</button></div></div>
  <span class="heroArt85" aria-hidden="true"></span>
 </div></div>
 <div class="bounds85 facts85">${[['stack',catalog85.length,'項官方來源'],['file',library84.length,'筆導讀'],['grid',Object.keys(groups85).length,'大分類']].map(([k,n,label])=>`<div>${icon(k)}<strong>${n}</strong>${label}</div>`).join('')}</div>
 <div class="walk85"><div class="bounds85"><h3>這個工具能做什麼？</h3>
 <div class="steps85">${steps.map(([name,desc,id,box])=>`<button data-about="${id}">${art(box)}<strong>${name}</strong><span>${desc}</span></button>`).join('')}</div></div></div>
 <div class="bounds85 coach85"><img class="tutorArt85" src="assistant-tutor-085.png" alt="" width="512" height="512"><div><div class="coachTitle85"><h3>橘貓小助教，陪你讀懂法規</h3><button data-about="quiz85">著作權小測驗　→</button></div>
 <div class="tips85">${tips.map(([k,name],i)=>`<button data-tip85="${i}" data-reader84="L48" aria-label="以館藏利用示範${name}">${icon(k)}${name}</button>`).join('')}</div></div></div>
 <div class="bounds85 notes85">${notes.map(([k,name,desc])=>`<div><h3>${icon(k)}${name}</h3><p>${desc}</p></div>`).join('')}</div>
 <div class="end85"><button data-about="qa">開始使用知識庫　→</button></div>`
 let position=0
 function sync(){
  const active=['','#/','#/about'].includes(location.hash)
  if(active!==page.hidden)return
  if(!active){
   position=page.scrollTop
   if($('#reader84').open)$('#reader84').close()
   if(document.title.startsWith('關於工具｜'))document.title=title
   nav.removeAttribute('aria-current')
  }
  document.body.classList.toggle('about85',active)
  page.hidden=!active
  if(active){
   document.title='關於工具｜'+title
   nav.setAttribute('aria-current','page')
   page.scrollTop=position
   $('#aboutHeading85').focus({preventScroll:true})
  }
 }
 addEventListener('hashchange',sync,true)
 // 法源清單在自己的 click 處理器中更新網址，完成後才同步首頁。
 $('#catalog85').addEventListener('click',sync)
 for(const id of ['qa','read','samples']){
  $('#'+id).addEventListener('click',()=>{
   if(page.hidden)return
   history.pushState(null,'','#/search')
   sync()
  },true)
 }
 page.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.dataset.about){
   $('#'+b.dataset.about).click()
   if(b.dataset.about==='qa')input.focus()
  }else if(b.dataset.tip85){
   const frame=$('#reader84 iframe')
   frame.addEventListener('load',()=>{
    const doc=frame.contentDocument
    const item=doc.querySelectorAll('#read article details')[Number(b.dataset.tip85)]
    if(item){item.open=true;item.scrollIntoView({block:'center'})}
   },{once:true})
  }
 }
 sync()
 const style=document.createElement('style')
 style.textContent=`
 body.about85{display:flex;flex-direction:column;height:100dvh;overflow:hidden}
 .about85>header{flex:none}
 .about85>main{display:none}
 .about85 :is(#qa,#read).on{border-color:transparent;color:inherit}
 @media(min-width:831px) and (max-width:1090px){
  body>header{padding-inline:12px;gap:6px}
  body>header nav{gap:4px}
  body>header nav button{padding-inline:8px;font-size:14px;white-space:nowrap}
  body>header .tag{display:none}
  body>header nav .desk29{margin-left:8px;padding-inline:10px}
 }
 #aboutPage85{overflow:auto;min-height:0;flex:1;color:#102f50;background:#f8fbff;scrollbar-gutter:stable;line-height:1.5;--orange:#c94b05}
 #aboutPage85 button{color:inherit;cursor:pointer;line-height:1.45;transition:background-color .15s,box-shadow .15s}
 #aboutPage85 button:focus-visible{outline:3px solid #256db0;outline-offset:-3px}
 #aboutPage85 .bounds85{width:92%;margin-inline:auto}
 @media(min-width:831px){
  #aboutPage85 .bounds85{width:var(--desktopWidth85)}
  #aboutPage85{scrollbar-gutter:stable both-edges}
 }
 #aboutPage85 .art85{display:block;overflow:hidden;pointer-events:none;flex:none;height:auto}
 .line85{width:1.5em;height:1.5em;stroke:#254f77;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;fill:none}
 .intro85{background:linear-gradient(115deg,#edf7ff,#d9edff);padding:clamp(22px,3vw,42px) 0 78px}
 .hero85{display:grid;grid-template-columns:50% 50%;align-items:center}
 .hero85>div{position:relative;z-index:1}
 #aboutHeading85{font-size:clamp(24px,4.2vw,62px);letter-spacing:-.035em;margin:0;line-height:1.29;font-weight:850;color:#0a294b;outline:none}
 .hero85 p{margin:1em 0;color:#294b69;font-size:clamp(15px,1.98vw,23px)}
 #aboutPage85 .heroArt85{display:block;width:106%;margin-left:-6%;aspect-ratio:2/1;background:var(--cat) center/contain no-repeat}
 .cta85{display:flex;gap:12px}
 #aboutPage85 :is(.cta85,.end85) button{padding:12px clamp(12px,2vw,28px);font-size:clamp(16px,1.85vw,21px);background:white;border:1px solid;color:#173f66;border-radius:12px;font-weight:700;white-space:nowrap}
 #aboutPage85 .cta85 button:first-child:not(:hover){background:#39658b;color:white;border-color:#39658b}
 #aboutPage85 :is(.cta85,.end85) button:hover{background:#315c82;color:white;border-color:#315c82}
 #aboutPage85 .facts85{position:relative;background:white;border:1px solid #d3e4f3;border-radius:20px;box-shadow:0 5px 18px #1c649716;display:grid;grid-template-columns:repeat(3,1fr);margin-top:-54px;padding:25px 0}
 .facts85 div{display:flex;align-items:center;justify-content:center;gap:10px;font-size:clamp(16px,1.96vw,22px);font-weight:700}
 .facts85 div+div{border-left:1px solid #bdd1e4}
 .facts85 .line85{width:2.25em;height:2.25em;stroke-width:1.4}
 .facts85 strong{color:#bf510d;font-size:clamp(32px,4.4vw,52px);line-height:1.1;font-variant-numeric:tabular-nums}
 #aboutPage85 h3{font-size:clamp(23px,3.2vw,38px);line-height:1.35;color:#0c2c4d;font-weight:800;margin:0 0 24px;text-align:center}
 .walk85{padding-top:clamp(28px,4vw,48px)}
 .steps85{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(10px,1.6vw,24px)}
 #aboutPage85 .steps85 button{background:white;display:grid;justify-items:center;gap:6px;padding:20px 6px 24px;border-radius:18px;border:1px solid #d6e6f3;box-shadow:0 4px 16px #1c649711;font-size:clamp(14px,1.75vw,21px)}
 #aboutPage85 .steps85 button:hover,#aboutPage85 .tips85 button:hover{border-color:#4077a1;box-shadow:0 4px 14px #245b8926}
 #aboutPage85 .steps85 .art85{height:clamp(72px,10vw,114px);max-width:100%;mask-image:radial-gradient(ellipse 69% 68%,black 74%,transparent)}
 .steps85 strong{font-size:1.55em;font-weight:800}
 .coach85{display:grid;grid-template-columns:27% 73%;align-items:center;background:linear-gradient(110deg,#e0f0ff,#cfe6fa);border-radius:23px;margin-top:30px;padding:16px 0}
 .coach85>.tutorArt85{display:block;width:76%;max-width:206px;height:auto;margin:auto}
 .coach85>div{padding:0 4%;border-left:1px solid #91b8d7}
 .coachTitle85{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:14px}
 #aboutPage85 .coach85 h3{font-size:clamp(19px,2.55vw,32px);text-align:left;margin:0}
 #aboutPage85 .coachTitle85 button{background:#39658b;color:white;font-size:clamp(15px,1.45vw,18px);font-weight:700;min-height:44px;padding:8px 16px;border-radius:12px}
 #aboutPage85 .coachTitle85 button:hover{background:#254f77}
 .tips85{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
 #aboutPage85 .tips85 button{border:1px solid #d4e6f5;background:white;border-radius:12px;padding:12px 0;font-size:clamp(14px,1.65vw,19px);font-weight:650;box-shadow:0 3px 7px #624d3714}
 .tips85 .line85{display:block;margin:0 auto 7px}
 .notes85{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-block:30px;background:white;border:1px solid #d3e4f3;border-radius:18px;padding-block:28px}
 .notes85>div{padding-inline:clamp(20px,2.2vw,32px)}
 .notes85>div+div{border-left:1px solid #d3e4f3}
 #aboutPage85 .notes85 h3{display:flex;align-items:center;gap:10px;text-align:left;font-size:clamp(18px,1.7vw,21px);line-height:1.4;margin:0 0 12px}
 .notes85 .line85{flex:none;width:1.35em;height:1.35em;stroke:#39658b}
 .notes85 p{margin:0;line-height:1.85;color:#344f68;font-size:16px;text-wrap:pretty}
 @media(max-width:900px){
  .notes85{grid-template-columns:1fr;padding:0 clamp(16px,4vw,32px);margin-block:20px}
  .notes85>div{padding:20px 0}
  .notes85>div+div{border-left:0;border-top:1px solid #d3e4f3}
  #aboutPage85 .notes85 h3{margin-bottom:8px}
 }
 .end85{background:#143b60;text-align:center;padding:24px 0 calc(24px + env(safe-area-inset-bottom))}
 @media(max-width:830px){
  #aboutPage85{scrollbar-gutter:auto}
  .facts85 div{gap:6px}
  .tips85{gap:4px}
  .cta85{gap:6px}
  #aboutPage85 .cta85 button{padding:10px 12px;font-size:15px}
 }
 @media(max-width:720px){
  #aboutPage85 .bounds85{width:92%}
  .hero85{display:flex;flex-direction:column;position:relative;text-align:center;padding-bottom:61px}
  .hero85>div{padding:0;position:static}
  #aboutHeading85{font-size:clamp(26px,7.8vw,40px)}
  .hero85 p{font-size:clamp(14px,4.3vw,18px);margin:12px 0 0}
  #aboutPage85 .heroArt85{width:min(100%,420px);margin:14px 0 8px}
  .cta85{position:absolute;bottom:3px;left:0;right:0;justify-content:center;gap:8px}
  #aboutPage85 .cta85 button{padding-inline:clamp(9px,3.4vw,18px);min-height:44px}
  .intro85{padding:23px 0 54px}
  #aboutPage85 .facts85{margin-top:-37px;border-radius:15px;padding:12px 0}
  .facts85 div{flex-direction:column;gap:3px;font-size:clamp(13px,3.6vw,16px)}
  .facts85 .line85{display:none}
  .facts85 strong{font-size:28px}
  #aboutPage85 h3{font-size:clamp(20px,5.8vw,26px);margin-bottom:16px}
  .steps85{grid-template-columns:1fr;gap:10px}
  #aboutPage85 .steps85 button{grid-template-columns:30% 70%;justify-items:start;align-items:center;gap:0;text-align:left;font-size:clamp(14px,3.8vw,18px);padding:12px 0}
  #aboutPage85 .steps85 .art85{grid-row:span 2;width:80%;justify-self:center;height:auto;max-height:80px}
  .steps85 strong{align-self:end;font-size:1.3em}
  .steps85 span{align-self:start}
  .coach85{display:block;margin-top:20px}
  .coach85>.tutorArt85{width:min(44%,160px)}
  .coach85>div{border:0}
  #aboutPage85 .coach85 h3{text-align:center;font-size:clamp(18px,5vw,23px);margin:10px 0}
  .coachTitle85{flex-direction:column;gap:0}
  .tips85{grid-template-columns:repeat(2,1fr);gap:8px}
  #aboutPage85 .tips85 button{display:flex;align-items:center;gap:8px;justify-content:center;font-size:15px;padding:10px 0}
  .tips85 button:first-child{grid-column:1/-1}
  .tips85 .line85{margin:0}
 }
 `
 document.head.append(style)
})()
