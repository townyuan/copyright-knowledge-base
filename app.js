const topics=['全部主題','音樂與翻唱','創作與歸屬','訓練與授權','商業使用','合理使用'],names={L:'著作權法',G:'生成式人工智慧著作權指引 1.0 版',S:'智慧局電子郵件 1151208（Suno）'},types={L:'法律',G:'指引',S:'函釋'};
const Q=[
[1,'用 AI 翻唱歌曲並上傳網路，會侵權嗎？','聲線、詞曲和錄音要分開看。製作翻唱可能涉及重製，上傳網路還涉及公開傳輸。先確認使用哪些素材，再核對授權與法定例外。','L26-1 G15 L22 L65','歌手 聲音 翻唱 youtube'],
[1,'AI 翻唱可以直接使用原曲伴奏嗎？','伴奏音檔和原曲詞曲可能分屬不同權利人。若使用既有錄音，應分別核對錄音及詞曲授權是否包括重製、上傳等用途。','G15 L22 L37 L26-1','卡拉OK 翻唱 音源'],
[1,'可以用配音員或歌手的聲音訓練 AI 嗎？','聲線本身與載有聲音的作品要分開判斷。訓練素材可能包含表演、錄音或視聽著作。可識別的聲音另有人格權風險。','G14 L7-1 L22 G16','翻唱 聲音模型 模仿 聲紋'],
[1,'用 Suno 生成歌曲，誰享有著作權？','分別檢視歌詞、旋律和錄音中的人類創作。純 AI 自主產出欠缺人類創意投入時不受保護。人工創作部分仍需符合原創性與創作性。','S1 G9 L10 L3','AI 音樂 詞曲 編曲 商用'],
[2,'反覆修改 Prompt，就能取得著作權嗎？','提示次數無法單獨證明創作。應能說明人類如何控制作品的具體表達，以及哪些部分由人創作。','G9 L3 L10-1','AI 提示詞 生成圖片'],
[2,'如何留下 AI 輔助創作的證明？','保留提示詞、生成時間、輸出檔案和人工修改前後的版本。若有爭議，可用來說明哪些部分出自人的創作。','G10 S1 G9','舉證 紀錄 草稿'],
[2,'員工和外包人員使用 AI，作品歸誰？','先確認受保護的人類創作部分，再區分職務著作與出資聘人創作。分別核對著作人與著作財產權歸屬的契約約定。','L11 L12 G9','委託 公司 雇主 授權'],
[3,'網路公開資料能拿來訓練 AI 嗎？','可下載不等於允許訓練。先辨識保護標的、保護期限及授權條件，若會重製受保護資料，需評估授權或適用的例外。','G6 L9 L22 L65','爬蟲 CC0 公眾領域'],
[3,'原本的詞曲授權是否包含 AI 訓練？','核對授權內容、地域、期間和利用方法。約定不明的部分推定為未授權，應先釐清訓練用途是否涵蓋在內。','L37 G6 L22','合約 音樂 授權範圍'],
[3,'建立 RAG 檢索資料庫要注意什麼？','建立內部資料庫時就可能重製他人著作。先核對收錄權限，再評估生成內容是否重現受保護的表達。參閱指引註 4。','G4 G16 L22','微調 模型 訓練'],
[4,'付費 AI 平台允許商用，就能放心使用嗎？','分開檢查平台條款、生成內容的權利歸屬，以及是否與既有作品實質近似。留意平台擔保的適用條件及排除事項。','G10 S1 G11','商業使用 授權 Suno'],
[4,'店裡播放 Suno 生成的背景音樂，需要授權嗎？','若涉及受保護的詞曲或錄音，應確認公開演出、錄音使用報酬、集管委託及平台條款。函釋第三點討論實體營業場所的使用情形。','S1 L26 L10','商用 公播 企業 品牌 AI'],
[4,'用別人的照片做 AI 廣告並發到社群，涉及哪些權利？','上傳照片、生成海報和發布廣告可能分別涉及重製、改作與公開傳輸。逐步核對原圖授權和使用方式。','G11 L22 L28 L26-1','商用 圖片 行銷'],
[5,'非營利或研究用途一定屬於合理使用嗎？','需綜合衡量利用目的與性質、著作性質、使用的質量與比例，以及對市場和價值的影響。非營利只是考量之一。','L65 G6','AI 訓練 教育'],
[5,'只要標註出處就可以引用作品嗎？','先檢查是否已公開發表、引用目的與必要性，並限於合理範圍。標示出處另有規定，單靠署名無法取代授權判斷。','L52 L64 L65','合理使用 引用 來源']];
const short={'L26-1':'公開傳輸權','L22':'重製權','L65':'合理使用','L37':'授權範圍','L10':'權利取得','L3':'用詞定義','L7-1':'表演','L9':'保護範圍','L26':'公開演出','L28':'改作與編輯','L11':'職務著作','L12':'出資聘人','L10-1':'表達與思想','L52':'引用','L64':'明示出處','G15':'附錄問題 2 · AI 翻唱','G14':'附錄問題 1 · 聲音訓練','G9':'人類創意投入','G10':'風險與紀錄','G11':'侵權案例','G4':'AI 運作流程','G6':'訓練階段','G16':'註腳','S1':'Suno · 令函要旨'};
const plain={'L26-1':'著作人原則上專有透過網路等方式向公眾傳達其著作的權利。表演人的規定針對已重製在錄音著作中的表演。','L22':'印刷、錄音或複製檔案等行為可能涉及重製。表演的錄製及特定暫時性重製另有規定。','L65':Q[13][2],'L37':Q[8][2],'L10':'著作完成時原則上即享有著作權，仍須符合保護要件。','L11':'職務上完成的著作，原則上受雇人為著作人，雇用人享有著作財產權。另有約定時應查契約。','L12':'出資聘請他人創作時，先看雙方約定。未約定時通常由受聘人擔任著作人並享有著作財產權，出資人仍可依法利用。','L3':'本條說明著作、著作人、重製、公開傳輸與改作等法定用語。','L7-1':'對既有著作或民俗創作的表演可獨立受保護，並不影響原作的著作權。','L9':'法令、公文及特定事實報導等不屬本法保護標的，須逐類檢查。','L26':'本條分別規定公開演出、表演人權利及錄音著作的使用報酬。','L28':'改作或編輯原作原則上是著作人的專有權利，本條對表演另有排除。','L10-1':'保護範圍是作品的表達，不及於背後的思想、程序或概念。','L52':'為報導、評論、教學、研究等正當目的而有必要時，可在合理範圍引用已公開發表的著作。','L64':'依本條列舉的規定利用作品時，應明示出處，並留意姓名標示方式。','G15':Q[0][2],'G14':Q[2][2],'G9':Q[4][2],'G10':Q[10][2],'G11':Q[12][2],'G4':Q[9][2],'G6':Q[7][2],'G16':'共 26 則補充資料，包含技術用語、司法案例與聲音人格權說明。','S1':'智慧局以人類實際創意投入判斷保護範圍，另討論舉證、商用條件、營業場所播放與實質近似風險。'};
const $=s=>document.querySelector(s),main=$('main'),left=$('aside'),right=$('article'),input=$('input'),list=$('#list'),small=()=>matchMedia('(max-width:830px)').matches;
const keys=Object.keys(D),refs=i=>Q[i][3].split(' ').filter(k=>reading||sources53.includes(k[0])),norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,''),tmp=document.createElement('div');
for(let k of keys){tmp.innerHTML=D[k].h;D[k].raw=tmp.textContent.replace(/\s+/g,' ');D[k].idx=norm([D[k].t,D[k].g,short[k]||'',D[k].raw].join(' '))}
let reading=false,query='',topic=0,active=0,key='L26-1',mode=0,doc='L',saved,results=[],questions=[];
function number(){let m=norm(query).replace(/[–－—]/g,'-').match(/^(?:著作權法)?第?(\d+)(?:條之|之|-)?(\d*)條?$/);return m&&m[1].length<=3?'L'+m[1]+(m[2]?'-'+m[2]:''):''}
function words(){return query.trim().split(/\s+/).filter(Boolean).map(norm)}
Object.assign(short,{"L1": "立法目的", "L2": "主管機關", "L3": "用語定義", "L4": "外國著作", "L5": "著作類別", "L6": "衍生著作", "L7": "編輯著作", "L7-1": "表演", "L8": "共同著作", "L9": "排除保護", "L10": "權利取得", "L10-1": "表達與思想", "L11": "職務著作", "L12": "出資聘人", "L13": "署名推定", "L15": "公開發表", "L16": "姓名表示", "L17": "禁止不當改動", "L18": "身後人格保護", "L19": "共同行使人格權", "L20": "強制執行限制", "L21": "人格權專屬", "L22": "重製權", "L23": "公開口述", "L24": "公開播送", "L25": "公開上映", "L26": "公開演出", "L26-1": "公開傳輸權", "L27": "公開展示", "L28": "改作與編輯", "L28-1": "散布權", "L29": "出租權", "L29-1": "雇主與出資人", "L30": "一般保護期", "L31": "共同著作期限", "L32": "匿名與別名", "L33": "法人著作", "L34": "特定作品期限", "L35": "到期日", "L36": "財產權讓與", "L37": "授權範圍", "L39": "設定質權", "L40": "共同創作占比", "L40-1": "共有權行使", "L41": "投稿與播送", "L42": "財產權消滅", "L43": "期滿利用", "L44": "機關內部參考", "L45": "司法程序", "L46": "學校授課", "L46-1": "教育播送", "L47": "教科書", "L48": "館藏利用", "L48-1": "論文摘要", "L49": "時事報導", "L50": "機關名義發表", "L51": "自用複製", "L52": "引用", "L53": "無障礙利用", "L54": "考試命題", "L55": "非營利活動", "L56": "播送前錄製", "L56-1": "社區天線", "L57": "實物展示", "L58": "戶外藝術", "L59": "軟體備份", "L59-1": "合法轉售", "L60": "出租例外", "L61": "時事論述", "L62": "公開言論", "L63": "例外利用方式", "L64": "明示出處", "L65": "合理使用", "L66": "人格權保留", "L69": "音樂強制授權", "L70": "銷售地域", "L71": "許可撤銷與廢止", "L79": "製版權", "L80": "製版權限制", "L80-1": "權利管理資訊", "L80-2": "防盜拷措施", "L81": "集體管理", "L82": "審議與調解", "L82-1": "調解送審", "L82-2": "核定效力", "L82-3": "已訴案件", "L82-4": "挑戰調解", "L83": "委員會規則", "L84": "排除與預防", "L85": "人格權救濟", "L86": "身後救濟", "L87": "視為侵權", "L87-1": "輸入例外", "L88": "財產損害賠償", "L88-1": "侵權物處置", "L89": "刊登判決", "L89-1": "求償時效", "L90": "共同權利救濟", "L90-1": "海關查扣", "L90-2": "查扣辦法", "L90-3": "技術保護求償", "L90-4": "平台免責前提", "L90-5": "連線服務", "L90-6": "快取服務", "L90-7": "儲存服務", "L90-8": "搜尋服務", "L90-9": "下架與回復", "L90-10": "善意下架", "L90-11": "不實通知", "L90-12": "通知程序", "L91": "重製侵權", "L91-1": "散布侵權", "L92": "公開利用侵權", "L93": "其他侵權刑責", "L95": "舊譯本違規", "L96": "軟體與出處罰則", "L96-1": "電子資訊罰則", "L96-2": "罰金裁量", "L97-1": "事業停業", "L99": "刑事判決登報", "L100": "告訴乃論", "L101": "業務犯罪", "L102": "外國法人告訴", "L103": "扣押與移送", "L105": "規費", "L106": "舊作適用", "L106-1": "WTO舊作", "L106-2": "既有利用", "L106-3": "既有改作", "L110": "舊註冊推定", "L111": "舊約權利", "L112": "外國舊譯本", "L113": "既有製版權", "L115": "國際協議", "L115-1": "登記資料閱覽", "L115-2": "專業法庭", "L117": "施行日期", "L14": "已刪除", "L38": "已刪除", "L67": "已刪除", "L68": "已刪除", "L72": "已刪除", "L73": "已刪除", "L74": "已刪除", "L75": "已刪除", "L76": "已刪除", "L77": "已刪除", "L78": "已刪除", "L94": "已刪除", "L97": "已刪除", "L98": "刪除尚未施行", "L98-1": "刪除尚未施行", "L104": "已刪除", "L107": "已刪除", "L108": "已刪除", "L109": "已刪除", "L114": "已刪除", "L116": "已刪除"});Object.assign(plain,{"L1": "保障創作者、兼顧公共利益與文化發展。本法沒規定的事項適用其他法律。", "L2": "經濟部主管著作權事務，並指定專責機關辦理。", "L3": "查「重製」「公開傳輸」「散布」等詞的法律意義，先看本條。例如公開傳輸包括讓公眾自行選時間、地點上網接收作品。", "L4": "外國作品能否在臺灣受保護，要看首次發行、互惠及適用的條約或協定等條件。", "L5": "列舉語文、音樂、美術、錄音、視聽、電腦程式等類型。同一件成品可能涉及多類作品。", "L6": "改編產生的新創作可獨立受保護，原作的權利仍然保留。", "L7": "資料的選擇和編排有創意時，這種編排可獨立受保護，收錄內容的權利仍歸原權利人。", "L7-1": "對既有作品或民俗創作的表演可獨立受保護，不影響原作權利。", "L8": "多人一起創作，且各自的創作無法拆開使用，才屬本條的共同著作。", "L9": "法令、公文、單純傳達事實的新聞語文報導等不受著作權保護。新聞照片或評論需另外判斷。", "L10": "符合保護條件的作品原則上完成即享有著作權，無須先辦登記。", "L10-1": "保護作品的具體表達，概念、方法、原理和發現本身不在保護範圍。", "L11": "員工在職務上完成作品，預設員工是著作人，雇主享有財產權。雙方可以另作約定，公務員也在適用範圍內。", "L12": "委外創作若未另約定，通常由受聘人擔任著作人並享有財產權，出資人仍可利用作品。", "L13": "依通常方式標示本名或知名別名，可推定署名者是著作人。發表與財產權歸屬也有相應的推定規則。", "L15": "著作人原則上可決定是否首次向公眾發表。權利移轉、授權或特定職務創作等情形，可能依法推定或視為同意。", "L16": "著作人可選擇用本名、別名或不署名。只有符合條文所定條件時，利用人才能省略署名。", "L17": "他人若扭曲、割裂或竄改作品內容、形式或名稱，因而損害作者名譽，作者可加以禁止。", "L18": "作者死亡或法人消滅後仍保護其人格利益，但依利用性質、程度等可認定不違背作者意思的情形除外。", "L19": "共同著作的人格權要全體同意才能行使，不能無故拒絕。也可選出代表行使。", "L20": "未公開發表的作品原件及財產權，除已作為買賣標的或本人同意，原則上不能強制執行。", "L21": "著作人格權只屬於著作人，不能轉讓或繼承。", "L22": "複製作品原則上由著作人決定。表演人可控制其表演被錄音、錄影或攝影。技術性暫時複製的例外有嚴格條件。", "L23": "語文著作的作者有權決定是否向公眾朗讀或口述其作品。", "L24": "作者原則上可控制作品的公開播送。已錄製或播送的表演再播送，另有例外。", "L25": "視聽作品的作者有權決定是否向公眾放映作品。", "L26": "公開演出文字、音樂、戲劇或舞蹈原則上須有權利依據。使用錄音公開演出時，錄音權利人另可請求使用報酬。", "L26-1": "作者原則上有權決定是否透過網路等方式向公眾提供作品。表演人的這項權利適用於已錄進錄音著作的表演。", "L27": "作者對尚未發行的美術或攝影作品享有公開展示權。", "L28": "作者有權決定作品是否被改編成新作，或編成編輯著作。這項規定不適用於表演。", "L28-1": "以出售、贈送等方式移轉所有權給公眾，原則上由作者決定。表演人的權利限於已錄入錄音著作的表演。", "L29": "作者原則上可決定作品的出租。表演人對已錄入錄音著作的表演也有出租權。", "L29-1": "雇主或出資人依第11或12條取得財產權後，可在取得範圍內行使重製、傳輸、出租等權利。", "L30": "原則上保護到作者死亡後50年。若身故後第40至50年間才首次公開發表，從發表時起算10年。", "L31": "共同著作的財產權保護到最後一位去世的作者死亡後50年。", "L32": "原則上從公開發表起算50年。可證明作者已去世超過50年或別名廣為人知時，另有規定。", "L33": "法人為著作人時，原則上自公開發表起保護50年。完成後50年內都未發表，就從完成時起算50年。", "L34": "攝影、視聽、錄音與表演原則上自公開發表起保護50年。完成後50年內未發表，改從完成時起算。", "L35": "保護期在屆滿那年的最後一天結束。分次發表作品要看各部分能否獨立成為作品等條件。", "L36": "可移轉全部或部分財產權，也可共有。受讓人只取得約定範圍內的權利，約定不明的部分推定未移轉。", "L37": "先看地域、期間、內容和使用方法。約定不明的部分推定未授權。專屬和非專屬授權在行使權利與再授權上有差別。", "L39": "用著作財產權作擔保後，若設定時沒有另行約定，權利人仍可行使權利。", "L40": "先依約定，沒約定就看創作貢獻，貢獻不明推定均分。有人放棄持分時，其餘作者按比例分配。", "L40-1": "行使共有財產權原則上需全體同意。移轉持分或設定質權也須其他共有人同意，不得無正當理由拒絕。", "L41": "投稿報刊或授權公開播送，沒有另行約定時推定只准刊登或播送一次。", "L42": "保護期屆滿，或無人繼承、承受而符合法定歸屬情形時，財產權消滅。", "L43": "財產權消滅後原則上可自由利用，仍要注意其他規定及作者人格利益。", "L44": "政府機關因立法或行政需要，可合理複製作品作內部參考，但不得不當損害權利人利益。", "L45": "專為司法程序所需，可合理複製作品，仍不可不當損害權利人利益。", "L46": "學校與教師在授課必要範圍可重製、演出或上映已發表作品。線上授課還須採取措施限制接收者等。", "L46-1": "符合條件的非營利教育播送或網路傳輸，除符合前條第二項外，需通知權利人並支付適當報酬。", "L47": "編製依法須審定或編定的教科書，可依條件重製、改作或編輯已發表作品。須注意通知及使用報酬規定。", "L48": "公共典藏機構可因研究、保存或館際需求等，在法定條件下複製館藏。提供數位閱覽另有限制。", "L48-1": "政府機關、合法教育機構及公共圖書館可複製條文所列已發表著作所附的摘要。", "L49": "報導時事時，可在報導必要範圍內使用採訪過程接觸的作品。", "L50": "以政府機關或公法人名義公開發表的作品，可在合理範圍內重製、播送或公開傳輸。", "L51": "個人或家庭為非營利目的，在合理範圍可用圖書館及非供公眾使用的設備複製已發表作品。", "L52": "為評論、研究、教學等正當目的確有必要，可合理引用已公開發表的作品。另須注意出處標示。", "L53": "為特定障礙者接觸作品，符合條件者可製作無障礙版本。誰能製作、提供給誰及如何傳送都有規定。", "L54": "機關、學校或教育機構辦考試可複製已發表作品作試題，但原作品本身就是試題時不適用。", "L55": "活動須同時不營利、不向觀眾或聽眾直接或間接收費、不付表演者報酬，才能依本條口述、播送、上映或演出已發表作品。", "L56": "廣播電視業者為合法播送可用自有設備預錄。錄製物原則上須在6個月內銷毀，符合保存例外者除外。", "L56-1": "為改善收視，合法社區共同天線可同步轉播合法無線電視臺節目，不能改動形式或內容。", "L57": "美術或攝影原件、合法複製品的所有人或經其同意者可公開展示。為解說展品可在說明書內重製。", "L58": "長期在公共戶外展示的美術或建築作品通常可利用，但仿建、特定重製或為販售美術複製品而重製等除外。", "L59": "合法程式複製品的所有人可為機器適配或備份而修改、複製自用。失去所有權時須注意銷毀義務及例外。", "L59-1": "在我國管轄區內取得原件或合法重製物所有權，可將該份物品出售或轉贈，並未取得另行複製的權利。", "L60": "原件或合法複製品的所有人原則上可出租。錄音及電腦程式通常除外，附屬程式另有例外。", "L61": "報刊或網路的政治、經濟及社會時事論述，可依條件轉載、播送或傳輸，須注意有無禁止聲明。", "L62": "政治或宗教公開演說、裁判程序及政府機關的公開陳述可利用。專門彙編特定人的言論須經同意。", "L63": "依法可利用作品時，能否進一步翻譯、改作或散布，要逐項對照本條列出的適用條號。", "L64": "依所列例外使用作品時要明示出處，原則上也要合理標示作者姓名或名稱。", "L65": "綜合考量使用目的與性質、作品性質、使用部分的質量與比例、對潛在市場和現有價值的影響。非營利只是因素之一。", "L66": "即使利用符合合理使用等財產權限制，仍須尊重著作人格權。", "L69": "收錄該音樂的銷售用錄音發行滿6個月，想另錄銷售用版本，須先取得強制授權許可並付費才能依本條利用。", "L70": "依第69條強制授權錄製的錄音複製品，不得銷往我國管轄區域外。", "L71": "申請資料虛假時應撤銷強制授權許可。未依許可方式利用時應廢止許可。", "L79": "無財產權或財產權已消滅的文字、美術作品，符合整理或重製、首次發行及登記條件後，製版人對版面享有10年特定重製權。", "L80": "製版權也適用本條指定的權利消滅與合理利用規定，須核對列舉範圍。", "L80-1": "原則上不得移除或更改電子權利資訊。明知資訊被違法移除或改動仍傳播作品，也可能違法。", "L80-2": "未獲合法授權原則上不得破解限制進入作品的措施，也限制提供相關設備或服務。法定例外見原文。", "L81": "權利人可經許可組成集管團體，集中行使權利、收取及分配使用報酬。", "L82": "專責機關設委員會處理報酬率、使用報酬爭議及權利糾紛。涉及刑事的權利爭議限告訴乃論案件。", "L82-1": "調解成立後，專責機關須在7日內將調解書交管轄法院審核，是否核定由法院依法判斷。", "L82-2": "法院核定調解後，當事人不能就同一事件再起訴、告訴或自訴。民事調解效力等同確定判決。", "L82-3": "判決確定前民事調解獲核定，視為調解成立時撤訴。刑事案件還要符合程序時點及當事人同意等條件。", "L82-4": "民事調解有無效或可撤銷原因，可在法院核定的調解書送達後30日內向原核定法院起訴。", "L83": "主管機關訂定委員會的組織規程及處理調解的辦法。", "L84": "權利遭侵害時可要求排除，已有受侵害風險時可要求預防。製版權人也適用。", "L85": "人格權遭侵害可請求賠償，包括非財產損害，也可要求標示姓名或採取適當措施恢復名譽。", "L86": "作者過世後，除遺囑另有指定，配偶、子女等親屬可依法定順序維護其人格利益。", "L87": "某些行為即使沒有直接複製作品，法律也視為侵權，例如特定未經同意的輸入或明知侵權仍提供特定服務。各款條件不同。", "L87-1": "特定機關利用、典藏保存、個人非散布使用等，符合用途、種類與數量限制時，可適用輸入例外。", "L88": "故意或過失侵害財產權或製版權須賠償。可依法選擇損害計算方法，難證明實際損害時可請法院酌定。", "L88-1": "請求排除侵害或賠償時，可一併請求銷毀侵權產物或主要侵權工具，或採其他必要處置。", "L89": "被害人可請求由侵害人負擔費用，在報刊刊登全部或部分判決內容。", "L89-1": "第85及88條求償，自知道損害及賠償義務人起2年不行使即消滅。從侵權行為起超過10年也一樣。", "L90": "共同著作的各權利人可各自請求救濟，並依自己的持分求償。其他共有財產權或製版權情形也適用。", "L90-1": "權利人可向海關申請查扣涉嫌侵權的進出口物品。須注意證明、擔保、起訴期限及錯誤查扣責任。", "L90-2": "海關查扣的實施辦法由主管機關會同財政部訂定。", "L90-3": "違反電子權利資訊或防盜拷規定造成權利人損害，須負賠償責任，並適用指定的救濟規定。", "L90-4": "網路業者要適用後續免責條款，須告知並落實保護措施、告知三次涉侵權的終止規則、公告窗口並符合技術要求。", "L90-5": "連線若由用戶發起或請求，經自動化傳輸，業者未篩選或修改資訊，並符合共同要件，可免負用戶侵權的賠償責任。", "L90-6": "快取業者符合資訊存取、更新及接到通知後立即處理等條件，才可能適用賠償免責。", "L90-7": "儲存平台須符合不知情、未直接從侵權獲利、接獲通知後立即下架或限制存取等條件，才能適用免責。", "L90-8": "搜尋業者須符合不知情、未直接從侵權獲利、接獲通知後立即處理連結等條件，才能適用免責。", "L90-9": "用戶可提出回復通知。權利人收件次日起10個工作日內若未提出訴訟證明，平台原則上須在轉送次日起14個工作日內恢復內容。", "L90-10": "業者依法處理或知悉疑似侵權後善意移除、限制存取，對該使用者可免負賠償責任。", "L90-11": "故意或過失提出不實侵權通知或回復通知，造成他人損害時須負賠償責任。", "L90-12": "聯繫窗口公告、通知與回復通知等程序細節，由主管機關訂定辦法。", "L91": "擅自重製而侵害財產權可能負刑責。以銷售或出租為目的有不同處罰。適用時先核對施行版本。", "L91-1": "侵權散布或明知是侵權複製品仍散布、意圖散布而陳列或持有，可能負刑責。供出來源因而破案可減刑。", "L92": "未經許可以公開演出、傳輸、改作、出租等列舉方式侵害財產權，可能面臨刑罰。", "L93": "侵害特定人格權、違反強制授權銷售地域限制或符合列舉的視為侵權行為，可能負刑責。", "L95": "違反第112條對特定舊外國著作譯本的限制，可能受刑事處罰。", "L96": "違反第59條第二項的程式銷毀義務或第64條出處規定，可處新臺幣5萬元以下罰金。", "L96-1": "違反第80-1條或第80-2條第二項的設備、技術、服務等規定，可能負刑責。", "L96-2": "法院決定罰金時要考慮行為人的經濟能力及犯罪所得，所得超出法定最高額時可依法加重。", "L97-1": "事業因特定網路侵權被判有罪仍不停止，經認定情節重大且限期未改善，可被命令停業或歇業。", "L99": "特定犯罪經被害人或其他有告訴權者聲請，可命被告付費刊登全部或部分判決。", "L100": "本版修正文以告訴乃論為原則，列出特定數位侵權、有償作品完整原樣利用及百萬元損害等例外條件。修正尚待施行，須查舊法。", "L101": "從業人員因執行業務犯罪，除處罰行為人外，法人或雇主也可能被科罰金。", "L102": "未經認許的外國法人，仍可就本條列舉的犯罪提出告訴或自訴。", "L103": "著作權或製版權侵害經告訴或告發後，司法警察可依法扣押侵害物並移送偵辦。", "L105": "申請強制授權、製版權相關登記、調解等事項須依規定繳費。", "L106": "民國81年6月10日修法前完成的作品，須按本條指定的舊法及過渡規則判斷。修法後完成的作品適用本法。", "L106-1": "WTO協定生效前原未取得保護、依本法仍在保護期的作品，可能取得保護。外國作品在源流國已到期者除外。", "L106-2": "在WTO協定生效前已使用或重大投資的特定作品，當時有兩年過渡安排。報酬及既有複製品銷售另有限制。", "L106-3": "WTO協定生效前已完成且符合條件的衍生作品可以繼續利用，須留意向原作權利人支付合理報酬的規定。", "L110": "民國81年6月10日修法前已完成註冊的著作，不適用第13條有關著作人等事項的推定規則。", "L111": "依指定舊法規定已取得的職務或委託創作權利，不套用第11及12條的新歸屬規則。", "L112": "特定舊外國作品未經同意的譯本，修法後原則上不得再重製，修法施行滿兩年後不得再銷售。", "L113": "民國92年6月6日修法前取得的製版權，按本法計算仍未到期者，適用本法。", "L115": "國內外團體或機構互訂著作權保護協議，經行政院核准可視為第4條的協定。", "L115-1": "公眾可閱覽、抄錄製版權登記簿、註冊簿或製版物樣本，舊資料另有規定。", "L115-2": "法院可設專業法庭或指定專人辦理，並應將判決書正本一份送交著作權專責機關。", "L117": "原則上公布日起施行，但部分修正有特定生效日或待行政院另定日期，須核對個別條文版本。", "L14": "第14條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L38": "第38條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L67": "第67條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L68": "第68條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L72": "第72條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L73": "第73條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L74": "第74條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L75": "第75條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L76": "第76條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L77": "第77條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L78": "第78條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L94": "第94條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L97": "第97條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L98": "第98條在收錄的修正文本中標為刪除，但刪除尚未施行。請查看修正前條文，不能據此推論已失效。", "L98-1": "第98-1條在收錄的修正文本中標為刪除，但刪除尚未施行。請查看修正前條文，不能據此推論已失效。", "L104": "第104條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L107": "第107條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L108": "第108條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L109": "第109條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L114": "第114條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。", "L116": "第116條已刪除，保留條號供追溯。查過去的事件時，請核對事件當時的法規版本。"});for(let k of keys)D[k].idx+=norm(short[k]||"");
const synonyms=['版權 著作權 copyright','商用 商業使用 商業用途 商業利用','AI 人工智慧 人工智能','生成式AI 生成式人工智慧','AI訓練 AI學習 模型訓練 訓練模型 訓練AI 訓練生成式AI','合約 契約','複製 重製 拷貝','集管團體 著作權集體管理團體','合理使用 fairuse','智慧局 智慧財產局','程式 軟體','錄音檔 音檔','個人使用 自用','署名 具名','作者 著作人','賠償 損害賠償','保護期限 保護期 保護期間 存續期間','網路 網絡','公有領域 公眾領域','授權許可 許可授權','AI翻唱 人工智慧翻唱'].map(x=>normList(x))
function normList(x){return x.split(' ').map(norm)}
const relate={
'版權':'著作財產權 著作人格權','商用':'商業目的 營利 授權範圍 使用條款','翻唱':'音樂著作 錄音著作 公開傳輸 重製 另行錄製','AI翻唱':'翻唱 模仿聲音 音樂著作 錄音著作','上傳':'公開傳輸 網路發布 重製','下載':'重製','公播':'公開演出 公開播送 公開上映','背景音樂':'營業場所 公開演出 使用報酬','AI訓練':'訓練資料 微調 資料探勘 模型開發者','微調':'模型訓練 訓練資料','訓練資料':'模型訓練 重製 合理使用','聲音':'表演 配音 聲線 錄音著作','歌聲':'表演 聲音 翻唱','詞曲':'歌詞 旋律 音樂著作','歌曲':'音樂著作 詞曲 錄音著作','音樂':'詞曲 錄音著作 表演人','版稅':'使用報酬 集體管理','分潤':'應有部分 使用報酬 共同著作','買斷':'讓與 專屬授權','授權':'再授權 契約 同意 強制授權','改編':'改作 衍生著作 編曲','編曲':'改作 音樂著作','抄襲':'實質近似 重製 改作','侵權':'侵害 損害賠償','侵害':'侵權','標註':'明示 出處 姓名','引用':'出處 合理使用','合理使用':'引用 合理範圍','作者':'姓名表示 共同著作','外包':'出資 受聘 聘請','員工':'受雇人 職務','保護期':'死亡後 屆滿','公有領域':'CC0 財產權消滅','AI音樂':'Suno 生成音樂 音樂著作','Suno':'生成音樂 平台使用條款','軟體':'電腦程式','照片':'攝影 美術著作','影片':'視聽 公開上映','賠償':'侵害 時效','下架':'移除 回復通知','重製':'錄音 暫時性重製','合約':'授權 約定 讓與','免費':'非營利 無償','教學':'學校 授課 教育','公開傳輸':'上傳 網路發布'}
const related=Object.fromEntries(Object.entries(relate).map(([a,b])=>[norm(a),normList(b)]))
let expanded=true,ranks={},plans=[]
function plan(w){
 let group=synonyms.find(g=>g.includes(w))||[w],near=[...new Set(group.flatMap(t=>related[t]||[]))].filter(t=>!group.includes(t))
 return [[w],group.filter(x=>x!=w),near]
}
function score(id,s){
 let rank=0,hits=[];if(plans.length&&plans.some(p=>p[0][0]=='版權'))s=s.replaceAll('製版權','製版')
 for(let p of plans){
 let r=p.findIndex(g=>g.some(t=>s.includes(t)))
 if(r<0||(!expanded&&r))return false
 rank=Math.max(rank,r);hits.push(p[r].find(t=>s.includes(t)))
 }
 ranks[id]={rank,hits};return true
}
function legacy(){
 ranks={};let n=number();plans=n?[]:(['ai學習','ai訓練','生成式ai','fairuse'].includes(norm(query))?[norm(query)]:words()).map(plan);
 const order=(i,j)=>ranks[i].rank-ranks[j].rank
 results=keys.filter(k=>(!reading||k[0]==doc)&&(n?k==n:score(k,norm([D[k].t,D[k].raw,short[k]||'',plain[k]||'',k=='L'||k=='G0'||k[0]=='S'?names[k[0]]:''].join(' ')))))
 questions=Q.map((q,i)=>i).filter(i=>(!topic||Q[i][0]==topic)&&(n?refs(i).includes(n):score(i,norm(Q[i].join(' ')+(refs(i).includes('S1')?'1151208':'')))));
 if(!n&&query){results.sort(order);questions.sort(order)}
}
function esc(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function originalBadge(id){
 const r=ranks[id];if(!query||!r)return ''
 return '<span class="reason r'+r.rank+'">'+['原詞','同義詞','關聯詞'][r.rank]+' · '+esc(r.hits.join(' ＋ '))+'</span>'
}
function alertLaw(k){return /^L(91|91-1|100|117|98|98-1)$/.test(k)?'<div class="notice">此條涉及尚未施行的修正或刪除，適用前請核對<a target="_blank" rel="noopener" href="https://law.moj.gov.tw/LawClass/LawOldVer.aspx?pcode=J0070017">修正前條文 ↗</a>。</div>':''}
function label(k){return k[0]=='L'?D[k].t+'　'+(short[k]||''):short[k]||D[k].t}
function ref(k,category,showPage=true){return '<button class="ref '+(k==key?'on':'')+'" data-k="'+k+'"><span class="tag">'+(typeof category==='string'?category:types[k[0]])+'</span><span class="grow">'+label(k)+'</span>'+(showPage&&k[0]=='G'?D[k].g:'')+' →</button>'}
function draw(){render53();
 $('#segments').textContent=query&&!number()&&method!==1?(detected52.length?'辨識線索　'+detected52.map(([title,v])=>v+' → '+title).join('、')+'　｜　':'')+'斷詞　'+tokens51.slice(0,7).join('、')+(focus51.length?'　｜　相關概念　'+focus51.join('、'):''):'';

 $('#hint').textContent=number()?'條號精確定位':!query?'試搜「版權」「商用」「翻唱」':!expanded?'僅比對輸入詞':plans.some(p=>p[1].length+p[2].length)?'依原詞、同義詞、關聯詞排序':'詞庫未收錄延伸詞，僅比對原詞';
 updateButtons();main.classList.toggle('reading',reading);$('#qa').className=reading?'':'on';$('#read').className=reading?'on':'';
 $('.chips').innerHTML=topics.map((v,i)=>'<button data-topic="'+i+'" class="'+(topic==i?'on':'')+'">'+v+'</button>').join('');
 $('#tools').innerHTML=reading?'<div class="reader"><select aria-label="選擇文件">'+Object.keys(names).map(d=>'<option value="'+d+'" '+(d==doc?'selected':'')+'>'+names[d]+'</option>').join('')+'</select><div class="bar"><b>文件目錄</b><small>'+results.length+' 筆</small></div></div>':'<div class="bar"><div class="switch">'+['問題摘要 '+questions.length,'文件搜尋 '+results.length].map((v,i)=>'<button data-mode="'+i+'" class="'+(mode==i?'on':'')+'">'+v+'</button>').join('')+'</div><small class="desktop">'+(mode?(sources53==='LGS'?'三份文件':Array.from(sources53).map(k=>types[k]).join('、')):'預先整理')+'</small></div>';
 let html='';
 if(!reading&&!mode)for(let i of questions){
 let q=Q[i],open=active==i;html+='<div class="card '+(open?'open':'')+'"><button class="question" data-i="'+i+'" aria-expanded="'+open+'"><span>'+badge(i)+q[1]+'</span><span>'+(open?'−':'＋')+'</span></button>'+(open?'<div class="answer"><small>重點摘要</small><p>'+q[2]+'</p><small>查閱依據</small>'+group53(refs(i))+'</div>':'')+'</div>'}
 else for(let k of results){
 let d=D[k],term=ranks[k]?.hits.find(t=>d.raw.toLowerCase().includes(t))||words()[0],pos=d.raw.toLowerCase().indexOf(term),sample=pos<0&&plain[k]?plain[k].slice(0,56):d.raw.slice(Math.max(0,pos-16),Math.max(0,pos-16)+52);
 const chapter=k[0]==='L'?(d.g||'').split(' ／ ').pop():''
 const preview=query?sample:chapter?'':d.g||(!reading||k[0]!=='L'?d.raw.slice(0,45):'')
 html+='<button class="hit '+(k==key?'on':'')+'" data-k="'+k+'">'+
  (chapter?'<small class="chapter">'+esc(chapter)+'</small>':'')+
  '<span class="hit-title">'+badge(k)+(!reading?types[k[0]]+'　':'')+label(k)+'</span>'+
  (preview?'<small>'+esc(preview)+'</small>':'')+'</button>'}
 list.innerHTML=html||'<div class="empty">沒有相符結果，請縮短關鍵字或清除篩選。<br><button class="link" data-reset>清除搜尋與篩選</button></div>';
}
function highlight(){
 if(!query||number())return;let w=document.createTreeWalker($('.text'),NodeFilter.SHOW_TEXT),a=[],node;while(node=w.nextNode())a.push(node);
 for(let el of a){let s=el.data,low=s.toLowerCase(),hits=[];for(let term of new Set([...words(),...Object.values(ranks).flatMap(r=>r.hits)])){let j=0;while((j=low.indexOf(term,j))>=0){hits.push([j,j+term.length]);j+=term.length}}
 if(!hits.length)continue;let start=0,f=document.createDocumentFragment();for(let [j,end] of hits.sort((a,b)=>a[0]-b[0])){if(j<start)continue;let m=document.createElement('mark');m.textContent=s.slice(j,end);f.append(s.slice(start,j),m);start=end}f.append(s.slice(start));el.replaceWith(f)}
}
function articleHeading(k){
 const title=D[k].t+(k[0]=='L'&&short[k]?'　'+short[k]:'')
 return '<small>'+D[k].g+'</small><h2>'+title+'</h2>'+netButton55(k)
}
function plainBlock(k){return (plain[k]?'<details open><summary>白話摘要</summary><p>'+plain[k]+'</p></details>':'')}
function show(k,focus=false){links51();
 key=k;let d=D[k],kind=k?.[0];main.classList.toggle('detail',!!(focus&&d&&small()));
 $('#top').innerHTML='<button class="mobile link" data-back>← '+(reading?'目錄':'結果')+'</button><b>'+(reading?'完整閱讀':'對應原文')+'</b>'+(d?'<div class="row">'+(!reading?'<button class="link" data-full>讀全文</button>':'')+'<a target="_blank" rel="noopener" href="'+d.u+'">官方原文 ↗</a></div>':'');
 if(d){$('#top').insertAdjacentHTML('beforeend','<button class="link" data-share title="複製全文與法源">複製</button><button class="link" data-asklaw>提問</button>');if(reading)history.replaceState(null,'','#/documents/'+k)}
 let area=$('.text');right.scrollTop=0;
 if(!d){area.innerHTML='<p>請從左側選取一筆資料。</p>';return}
 let info=kind=='L'?'民國 111 年 6 月 15 日修正 · 部分條文施行日未定':kind=='G'?'智慧財產局 · 參考指引，不具法律拘束力':'智慧財產局 · 個案函釋，115 年 12 月 8 日';
 let head='<div class="row"><span class="tag">'+types[kind]+'</span><b>'+names[kind]+'</b></div><small>'+info+'</small>';
 let warn=kind=='L'&&/^L(91|91-1|100|117|98|98-1)$/.test(k)?'<div class="notice">本條涉及尚未施行的修正或刪除，請先核對<a target="_blank" href="https://law.moj.gov.tw/LawClass/LawOldVer.aspx?pcode=J0070017">修正前條文 ↗</a>。</div>':'';
 if(reading){
 area.innerHTML=head+keys.filter(j=>j[0]==doc).map(j=>'<section id="sec'+j+'" class="'+(j==k?'current':'')+'">'+articleHeading(j)+alertLaw(j)+plainBlock(j)+D[j].h+'</section>').join('');
 }else{
 let rel=active>=0&&!mode?refs(active).filter(j=>j!=key):[]
 let supp=(pairs53[k]||[]).filter(inScope).filter(j=>!rel.includes(j))
 if(kind==='L'&&/^L[0-9]/.test(k)){
 let role=active>=0&&!mode?(refs(active).find(x=>/^L[0-9]/.test(x))===k?'主要法條':'補充法條'):role53(k)
 if(role)head+='<div><span class="law53 first53">'+role+'</span><small>依本次查詢分類，請核對原文</small></div>'
 }
 
 area.innerHTML=head+'<div style="margin-top:16px">'+articleHeading(k)+'</div>'+warn+plainBlock(k)+(k=='G13'?'<p>選擇附錄問題</p>'+ref('G14')+ref('G15'):d.h)+(supp.length?'<div class="sub"><small>補充法條 · 與本條相關</small>'+supp.map(j=>ref(j,'補充')).join('')+'</div>':'')+(rel.length?'<div class="sub"><small>本題其他依據</small>'+rel.map(j=>ref(j,undefined,false)).join('')+'</div>':'')}
 links51();highlight();sizeLastSection();if(reading&&k!=keys.find(j=>j[0]==doc))jump($('#sec'+k));
}
// Keep the single official link and toolbar actions tied to the visible section.
function sizeLastSection(){
 if(!reading||!right.clientHeight)return
 const last=$('.text > section:last-child')
 if(last)last.style.minHeight=Math.max(0,right.clientHeight-$('#top').offsetHeight-12)+'px'
}
new ResizeObserver(sizeLastSection).observe(right)
right.addEventListener('scroll',()=>{
 if(!reading||!right.clientHeight)return
 const sections=right.querySelectorAll('.text > section[id^="sec"]')
 if(!sections.length)return
 const edge=$('#top').getBoundingClientRect().bottom+32
 let lo=0,hi=sections.length
 while(lo+1<hi){
  const mid=(lo+hi)>>1
  if(sections[mid].getBoundingClientRect().top<=edge)lo=mid
  else hi=mid
 }
 const current=sections[lo],id=current.id.slice(3),link=$('#top a')
 if(!link||!D[id]||id===key)return
 key=id
 link.href=D[id].u
 link.title=D[id].t
 $('.text section.current')?.classList.remove('current')
 current.classList.add('current')
 $('#list .hit.on')?.classList.remove('on')
 const row=$('#list .hit[data-k="'+id+'"]')
 if(row){
  row.classList.add('on')
  const rect=row.getBoundingClientRect()
  if(left.clientHeight&&(rect.top<$('#tools').getBoundingClientRect().bottom||rect.bottom>left.getBoundingClientRect().bottom))locate()
 }
 history.replaceState(null,'','#/documents/'+id)
},{passive:true})
function jump(e){if(e)right.scrollTop+=e.getBoundingClientRect().top-$('#top').getBoundingClientRect().bottom-12}
function run(auto=false){
 main.classList.remove('detail');filter();if(!reading&&auto)mode=number()||ask56||matches53.length&&results.length||!questions.length&&results.length||query&&results.length&&questions.length&&ranks[results[0]].rank<ranks[questions[0]].rank?1:0;
 active=questions[0]??-1;let k=reading||mode?results[0]:active<0?null:refs(active)[0];key=k;draw();left.scrollTop=0;show(k)}
function startRead(k){++epoch;notice="";
 if(!reading)saved={method,expanded,query,topic,active,key,mode,pos:left.scrollTop};
 reading=true;doc=k?.[0]||'L';query=input.value='';key=k||'L';filter();draw();show(key,!!k);locate()}
function locate(){let e=$('#list .on');if(e)left.scrollTop+=e.getBoundingClientRect().top-$('#tools').getBoundingClientRect().bottom-15}
$('#qa').onclick=()=>{if(!reading){main.classList.remove('detail');return}reading=false;++epoch;notice="";({method,expanded,query,topic,active,key,mode}=saved);$("#expand").checked=expanded;input.value=query;filter();draw();show(key);left.scrollTop=saved.pos};
$('#read').onclick=()=>{if(!reading)startRead();else main.classList.remove('detail')};
$('form').onsubmit=e=>{e.preventDefault();input.blur();submitSearch()};
function reset(){answer56=answerQuery56="";if(!reading)sources53='LGS';++epoch;notice='';input.value=query='';topic=0;run(true)}
$('#clear').onclick=reset;input.onsearch=()=>{if(!input.value)reset()};$('#help').onclick=()=>$('dialog:not(#net55):not(#ai60):not(#cmp)').showModal();
document.onchange=e=>{if(e.target.tagName=='SELECT'&&main.contains(e.target)){doc=e.target.value;reset()}};
main.onclick=e=>{
 const a=e.target.closest('button,a');if(!a)return;let z=a.dataset;
 if(a.getAttribute('href')?.startsWith('#note')){e.preventDefault();if(!reading)startRead('G16');jump($(a.hash));return}
 if(z.net55){trail55.splice(0,trail55.length,z.net55);open55(z.net55);return}
 if('topic'in z){topic=+z.topic;mode=0;run();$('.chips .on').scrollIntoView({block:'nearest',inline:'nearest'})}
 if('mode'in z){mode=+z.mode;run()}
 if('reset'in z)reset();
 if('back'in z)main.classList.remove('detail');
 if('full'in z)startRead(key);
 if('i'in z){active=active==+z.i?-1:+z.i;key=active<0?null:refs(active)[0];draw();show(key);let el=$('.open');if(el)left.scrollTop+=el.getBoundingClientRect().top-$('#tools').getBoundingClientRect().bottom-8}
 if(z.k){key=z.k;draw();show(key,true);if(!reading&&mode)locate()}
};
$('#expand').onchange=e=>{expanded=e.target.checked;submitSearch()};
const methods=['關鍵字','語意','混合'],examples=['把歌手的人聲錄進樣本庫，錄下表演涉及什麼權利？','著作財產權 屆滿 年底','我用 AI 做的歌放在咖啡廳播，需要付錢嗎？','上班做的設計歸誰','翻唱','我付錢請人畫的圖是我的嗎'];
let method=2,cache=new Map(),session,loading,epoch=0,notice='',vectors;
async function init(){
 ort.env.wasm.numThreads=1;ort.env.wasm.simd=true;ort.env.wasm.proxy=false;
 ort.env.wasm.wasmPaths=new URL('assets/',location.href).href;
 const load=async name=>{const r=await fetch('assets/'+name);if(!r.ok)throw Error(name);return r.arrayBuffer()}
 const [model,vec]=await Promise.all([load('model.onnx'),load('vec.bin')]);
 vectors=new Float32Array(vec)
 session=await ort.InferenceSession.create(new Uint8Array(model),{executionProviders:['wasm']})
}
function tokens(s){
 let ids=[101],w=Object.hasOwn;
 for(let part of Array.from(s.normalize('NFKC').toLowerCase(),c=>CMap[c]||c).join('').match(/[a-z0-9]+|[^\s]/gu)||[]){
 let arr=[],start=0;while(start<part.length){let end=part.length;for(;end>start;end--){let t=(start?'##':'')+part.slice(start,end);if(w(voc,t)){arr.push(voc[t]);break}}
 if(end===start){arr=[100];break}start=end}ids.push(...arr);if(ids.length>=128)break}
 return ids.slice(0,127).concat(102)
}
async function encode(s){
 if(cache.has(s))return;if(!session)await (loading??=init().catch(e=>{loading=null;throw e}));
 let ids=tokens(s.slice(0,512)),make=a=>new ort.Tensor('int64',BigInt64Array.from(a,BigInt),[1,ids.length]);
 let out=await session.run({input_ids:make(ids),attention_mask:make(ids.map(()=>1)),token_type_ids:make(ids.map(()=>0))});
 let x=Object.values(out)[0].data.slice(0,512),mag=Math.hypot(...x),scores={};
 if(!mag||!isFinite(mag))throw Error('模型無輸出');
 vecIds.forEach((id,i)=>{let v=0;for(let j=0;j<512;j++)v+=vectors[i*512+j]*x[j];scores[id]=Math.max(scores[id]||0,v/mag)})
 cache.set(s,scores)
}
const grams=s=>new Set(norm(s).match(/[a-z0-9]+|(?=([\u3400-\u9fff]{2}))/g)?.filter(Boolean)||[])
function parts(s){
 let g=grams(s);for(let m of norm(s).matchAll(/(?=([\u3400-\u9fff]{2}))/g))g.add(m[1]);return g
}
const bag={},df=new Map()
function indexText(id,s){bag[id]=parts(s);for(let g of bag[id])df.set(g,(df.get(g)||0)+1)}
keys.forEach(k=>indexText(k,[D[k].t,short[k]||'',plain[k]||'',D[k].raw.slice(0,1200)].join(' ')))
Q.forEach((q,i)=>indexText(i,q[1]+q[2]+' '+q[4]))
function fragments(id){
 let p=[...parts(query.slice(0,240))].filter(t=>df.has(t)),matched=p.filter(x=>bag[id].has(x))
 if(!matched.length||p.length<2)return 0
 let weight=x=>Math.log(210/(df.get(x)+1)),sum=xs=>xs.reduce((a,t)=>a+weight(t),0)
 return Math.min(.8,sum(matched)/sum(p)*1.2)
}
const terms51={
'職務著作':'受雇人 雇用人 受僱 上班 全職 員工 聘僱 雇員 職務上',
'出資聘人':'委外 外包 受聘 委製 委託創作 請人 自由音樂人 出資人 接案',
'姓名表示':'署名 掛名 列名 具名 漏列',
'財產權讓與':'讓與 轉讓 買斷 讓售',
'授權範圍':'地域 授權期間 非專屬 專屬授權 再授權 合約 契約 跨境',
'共有權行使':'共有 共有人 共同持有 共同授權 全體同意 共有權',
'共同創作占比':'分潤 拆帳 應有部分 持分 比例 占比 怎麼分 分成',
'共同著作期限':'最後死亡 最後去世',
'改作與編輯':'改作 翻填 翻譯 改編 編曲 重填 改填 填詞',
'公開傳輸權':'串流 隨選 上架 上傳 公開傳輸 數位發行 線上播放',
'公開播送':'電台 電臺 廣播 公開播送',
'公開演出':'公播 公開演出 背景音樂 商場 餐廳 咖啡廳',
'重製權':'重製 複製 拷貝 重製權',
'音樂強制授權':'強制授權 強制許可',
'集體管理':'集管團體 集管 代收 集體管理 版稅代收',
'引用':'樂評 引用 節錄',
'非營利活動':'非營利 免費演唱會 公益演出',
'求償時效':'時效 求償期限',
'特定作品期限':'錄音保護期'
}
const domain51=Object.entries(terms51).map(([t,s])=>[t,[t,...s.split(' ')]])
const split51=typeof Intl.Segmenter=='function'?new Intl.Segmenter('zh-Hant',{granularity:'word'}):null
const lex51=[...new Set([...domain51.flatMap(x=>x[1]),...synonyms.flat(),...Object.keys(related),...Object.values(short).map(norm)])].filter(x=>x.length>1).sort((a,b)=>b.length-a.length)
const stop51=new Set('一個 什麼 如何 可以 需要 哪種 是否 有人 用來 這首 哪一 自己 哪些 其中 一起 沒有 他人 這樣 別人 取得 之前 以及 多少 怎樣 能否 這個 請問 相關 哪個 之後 涉及'.split(' '))
let tokens51=[],focus51=[],docScope='all'
const actions52=[
 ['重製權',/錄進|錄下|錄起來|側錄|翻錄|錄製|錄成|錄到|灌錄|收錄人聲|複製|備份|拷貝|翻印|燒錄|掃描|取樣|抓取音檔|轉錄|下載|壓片/],
 ['公開傳輸權',/上傳|上架|上載|傳到網路|放到網路|公開分享連結|隨選收聽|線上播放|提供下載|讓人下載|串流播放/],
 ['公開演出',/公演|演唱|現場唱|現場演奏|獻唱|播歌|播放音樂|播放唱片|放歌|播放背景音樂|唱給觀眾|現場翻唱/],
 ['公開播送',/電[臺台].{0,8}播|廣播|播送|電視[臺台].{0,8}播/],
 ['改作與編輯',/改編|翻譯|重新編曲|翻填|改填|改寫|重新填詞|改成中文版|重新配器|重編/],
 ['衍生著作',/(?:改編|新版本|重新編|改作).{0,18}(?:獨立|保護|新作品)/],
 ['散布權',/出售|販售|贈送|賣出|散布|賣給|配發/],
 ['合法轉售',/轉售|二手|賣掉.{0,6}(?:正版|專輯|唱片)/],
 ['出租權',/出租|租給|租借/],
 ['財產權讓與',/買斷|讓與|轉讓|轉賣版權|移轉著作財產權/],
 ['授權範圍',/授權給|再授權|轉授權|簽約|續約|獨家代理|獨家授權/],
 ['共有權行使',/(?:共有|共同持有).{0,22}(?:授權|簽約|轉讓|出售|同意|行使)/],
 ['姓名表示',/署名|掛名|漏列|列名|標示作者|不具名|隱去姓名|用藝名/],
 ['公開發表',/第一次發表|首次發表|首發|公開發表|未發表|提前公布/],
 ['禁止不當改動',/竄改|扭曲|歪曲|損害名譽|名譽受損/],
 ['引用',/引用|節錄|摘錄/],['明示出處',/標[註示明].{0,4}(?:出處|來源)|註明出處/],
 ['到期日',/年底|年末|年終|十二月三十一|12月31|當年末日|屆滿日/],
 ['財產損害賠償',/求償|索賠|賠償|賠多少/],['求償時效',/求償期限|超過.{0,5}還能告|時效/],
 ['排除與預防',/禁止侵害|排除侵害|停止侵害|制止侵權|防止侵害/],
 ['下架與回復',/回復通知|要求恢復|恢復上架|申請復原/],
 ['集體管理',/代收|代管版權|集體管理|分配使用報酬/],
 ['共同創作占比',/怎麼分|分配比例|拆帳|分潤/],
 ['表演',/詮釋|演奏本身|表演本身/]
]
let detected52=[]
function action52(s){
 detected52=[]
 if(expanded&&query&&!number()&&method!==1)for(let [title,rule] of actions52){
 const m=s.match(rule);if(!m)continue
 if(title==='散布權'&&/版權|著作財產權|人格權|二手/.test(s)&&!/散布/.test(s))continue
 if(title==='出租權'&&/例外|合法|原件|所有人/.test(s)){detected52.push(['出租例外',m[0]]);continue}
 if(title==='公開演出'&&/演唱會/.test(s)&&!/現場|演唱他人/.test(s))continue
 if(title==='重製權'&&/提供下載|讓人下載/.test(s)&&!/錄製|複製/.test(s))continue
 detected52.push([title,m[0]])
 }
}
function limit52(r){
 if(!r?.concept)return 0
 return (r.action?.11:r.weak?.025:.075)/Math.sqrt(Math.max(1,focus51.length))
}

function cuts51(){
 let s=norm(query),found=lex51.filter(x=>s.includes(x)),seg=split51?[...split51.segment(query)].filter(x=>x.isWordLike).map(x=>norm(x.segment)):[...parts(query)]
 tokens51=[...new Set([...found,...seg])].filter(x=>x.length>1&&!stop51.has(x)&&!found.some(y=>y!==x&&y.includes(x))).slice(0,24)
 focus51=expanded?domain51.filter(([t,ls])=>ls.some(l=>s.includes(l))).map(a=>a[0]):[]
 if(expanded&&/期限|期間|到期|過世|死亡|保護期/.test(s)){
 if(/共同|合寫|合著/.test(s))focus51.push('共同著作期限')
 if(/錄音|視聽|攝影|表演/.test(s))focus51.push('特定作品期限')
 }
 action52(s);focus51=[...new Set([...focus51,...detected52.map(x=>x[0])])]
}
function adjustment(k){
 if(typeof k==='number'||!query||number())return 0
 const ai=/ai|人工智|模型|指引|suno|函釋/.test(norm(query))
 return k==='G16'&&!query.includes('註腳')?-.095:k[0]==='L'?(ai?0:.032):ai?.024:-.018
}
function enrich(){
 cuts51()
 if(!query||number()||method===1||!expanded)return
 const group=keys.filter(k=>!reading||k[0]==doc).concat(Q.map((q,i)=>i).filter(i=>!topic||Q[i][0]===topic))
 for(const k of group){
 const isQ=typeof k==='number',title=norm(isQ?Q[k][1]:short[k]||D[k].t),body=norm(isQ?Q[k].join(' '):D[k].raw+(plain[k]||'')),exact=ranks[k]
 const contains=(s,t)=>t==='版權'?s.replaceAll('製版權','製版').includes(t):s.includes(t)
 const topicHit=focus51.includes(title),direct=tokens51.filter(t=>contains(title,t)),any=tokens51.filter(t=>contains(body,t)||contains(title,t))
 if(!exact&&!topicHit&&!direct.length&&(!any.length||any.length/Math.max(tokens51.length,1)<.45))continue
 let coverage=any.length/Math.max(tokens51.length,1)
 const action=detected52.find(x=>x[0]===title)?.[1],weak=topicHit&&!action&&!direct.length&&/^(公開演出|共同著作期限|特定作品期限|授權範圍|改作與編輯)$/.test(title)
 let conf=Math.min(1,Math.max(direct.length?.72+.22*coverage:0,exact?[.86,.74,.55][exact.rank]:0,.26+.44*coverage))
 if(title===norm(query))conf=1
 ranks[k]={hits:exact?.hits||[...new Set([...(topicHit?[title]:[]),...direct,...any])].slice(0,4),rank:exact?.rank??(topicHit?2:0),concept:topicHit,action,weak,partial:!exact&&!topicHit,conf,order:conf+adjustment(k)}
 const r=ranks[k];r.base=!exact&&!direct.length&&coverage<.45?0:conf
 if(topicHit){r.conf=Math.min(1,Math.max(conf,.99));r.order=Math.min(1,r.conf+limit52(r))+adjustment(k)}
 }
 const sort=a=>a.filter(k=>ranks[k]).sort((x,y)=>ranks[y].order-ranks[x].order)
 results=sort(group.filter(k=>typeof k==='string'));questions=sort(group.filter(k=>typeof k==='number'))
}
function source51(id){
 let d=D[id];if(!d)return ''
 let label=id[0]=='L'?'法源 · 著作權法 '+(id=='L'?'全文':d.t):id[0]=='G'?'智慧局指引 '+d.g:'智慧局函釋 1151208'
 return '<a class="src51" target="_blank" rel="noopener noreferrer" title="'+d.u+'" href="'+d.u+'">'+label+' ↗</a>'
}
function links51(){
 for(let item of document.querySelectorAll('#grid [data-pick]')){
 let id=item.dataset.k||item.dataset.pick;if(!D[id]||item.nextElementSibling?.classList.contains('src51'))continue
 item.insertAdjacentHTML('afterend',source51(id))
 }
}

function keywordMass(id){
 if(ranks[id]?.conf)return ranks[id].conf;
 const r=ranks[id];if(!r)return 0;
 let title=typeof id=='number'?Q[id][1]:D[id].t+' '+(short[id]||'');
 return [0.86,.74,.55][r.rank]+(r.hits.some(x=>norm(title).includes(x))?.12:0)
}
let sources53='LGS',matches53=[],intent53='',limits53=[]
const rules53=[
 ['41','授權次數','24 37',/播送|廣播|投稿|刊載|電台|電臺/,/幾次|一次|重播|次數|推定|第二次|再播/],
 ['10-1','保護範圍','3 5',/構想|點子|概念|想法|題材|故事大綱|思想|原理|方法本身|風格本身/],
 ['86','身後救濟','18 84 85',/身故|去世|死亡|過世|遺囑|身後/,/親屬|家屬|遺屬|子女|出面|家人|配偶/],
 ['18','身後人格保護','21 86',/身故|去世|死亡|過世|身後|消滅後|死後/,/人格|名譽|署名|尊重|竄改/],
 ['21','人格權歸屬','18 36',/人格權/,/轉讓|繼承|出售|賣掉|移轉|讓與/],
 ['11','職務創作','12 29-1',/職務|全職|雇員|受僱|受雇|上班|員工/,/誰|歸屬|權利|公司|雇主|版權/],
 ['12','委託創作','11 37',/委製|外包|接案|委託|獨立製作|自由工作|請人|找.{0,9}(?:製作|設計|配樂|作曲|作詞|編曲)|付錢|匯款|支付費用|出資/,/歸誰|權利|版權|著作人|財產權|誰的|所有權|誰擁有|算誰|誰能用/],
 ['40-1','共有權行使','40 37',/共有|共同持有|持分/,/授權|轉讓|同意|行使|質權|簽約/],
 ['40','共同創作占比','8 40-1',/共同|一起|合寫|合著/,/占比|比例|持分|怎麼分|應有部分|均分/],
 ['8','共同著作認定','40 40-1',/分開使用|拆開用|分離利用|共同著作嗎/],
 ['37','授權條件','36 41',/授權|合約|同意書|契約|許可/,/專屬|再授權|轉授權|非獨家|沒寫|約定不明|地域|區域|範圍|海外|日本|台灣|臺灣|期限|到期|獨家|限制/],
 ['36','權利讓與','37 21',/讓與|轉讓|買斷/,/財產權|部分|永久|全部/],
 ['35','到期日計算','30 34',/年底|當年末|年末|分次公開|逐次公開|最後一天|12月31日/],
 ['31','共同著作期限','30 35',/共同|合著|合寫|最後死亡/,/死亡|過世|期限|幾年|保護期/],
 ['32','匿名作品期限','30 35',/匿名|不具名|別名|不知道作者/,/期限|計算|幾年|保護期/],
 ['33','法人作品期限','35 30',/法人/,/發表|期限|幾年|保護期|五十年/],
 ['34','特定作品期限','33 35',/錄音|視聽|攝影|表演/,/多久|幾年|期限|保護期|年限/],
 ['30','個人作品期限','35 31',/作者|個人|詞人|作曲人/,/死後|過世|死亡/,/幾年|期限|多久|保護期|發表/],
 ['70','強制授權地域','69 71',/強制授權/,/海外|出口|外銷|國外|境外/],
 ['71','強制授權許可效力','69',/強制授權/,/撤銷|廢止|虛假|造假|虛偽|不實/],
 ['69','音樂強制授權','70 71',/強制授權|另錄/,/發行|翻唱|錄音|多久|申請|錄製/],
 ['64','標示出處','52 65',/出處|來源/,/標明|註明|明示|標示|標註|附上/],
 ['55','活動利用條件','26 65',/非營利|不收費|免費|不售票|不付費|沒有收費/,/演唱會|公益|音樂會|活動|表演人|酬勞/],
 ['65','合理使用判斷','52 64',/合理使用|合理嗎|使用比例|市場影響|幾秒|十秒|秒數/,/衡量|考慮|標準|判斷|一定|侵權|因素/],
 ['46','授課利用','46-1 63',/老師|學校|教師/,/授課|上課|班上|課堂/],
 ['22','錄製表演','7-1 26',/錄下|錄進|錄成|側錄|錄製|翻錄|錄音權|錄起來|收錄人聲/,/表演|歌手|演奏|演出|現場|樣本|人聲|樂手/],
 ['26-1','網路隨選','22 28',/隨選|隨時點|上架|上傳|放到網路|串流/,/平台|收聽|網路|點播|線上|公開|影音|影片|分享/],
 ['26','演出與報酬','22 37',/餐廳|店內|背景音樂|公開演出|營業場所/,/播放|收費|報酬|付費|唱片|公播/],
 ['60','出租例外','29 59-1',/出租/,/例外|合法|所有人/],
 ['59-1','合法轉售','28-1 60',/二手|合法重製物/,/轉售|賣掉|再賣|轉贈/],
 ['89-1','求償時效','88 85',/求償|損害|賠償|侵權/,/時效|二年|十年|逾期|多久內/],
 ['85','人格權救濟','17 86',/人格權|非財產/,/賠償|恢復名譽|精神損失/],
 ['90-11','不實通知','90-9 90-10',/通知|平台/,/虛假|不實|謊報/],
 ['90-9','下架回復','90-7 90-11',/回復通知|恢復上架|平台下架|反通知/],
 ['82','報酬爭議調解','81 82-1',/報酬|集管|集體管理/,/爭議|調解/]
]
const added54=[
 ['105','申請規費','69 82',/規費|申請費/],
 ['101','業務犯罪與法人責任','91 92',/公司|法人|受僱|員工|從業人員/,/業務犯罪|法人罰金|兩罰|執行業務.{0,8}犯罪/],
 ['90','共同權利救濟','40-1 88',/共同著作|共有|共同創作/,/求償|賠償|提告|救濟/],
 ['89','民事判決刊登','85 88',/判決/,/登報|刊登|登載|報刊|報紙/],
 ['99','刑事判決刊登','89',/刑事|有罪/,/登報|刊登|登載/],
 ['40-1','共有持分處分','39 40',/共有|持分|共同持有/,/設質|質押|設定質權/],
 ['26','現場擴音演出','24 37',/喇叭|擴音|音響|揚聲器/,/顧客|公眾|商場|店內|餐廳/],
 ['39','質權設定與行使','36 40-1',/質權|設質|質押|抵押融資/],
 ['37','授權後權利變動','36',/授權|許可|使用權/,/易主|換人|轉手|新東家|後來.{0,8}(轉讓|讓與)/],
 ['36','轉讓範圍','37',/轉讓|讓與|買斷/,/契約|條款|約定|範圍|沒寫|未列|歸屬/],
 ['45','司法程序利用','63 65',/訴訟|法院|審判|官司|司法程序/,/重製|影印|複印|複製|證據/],
 ['44','機關內部參考','65',/政府|機關|公務/,/內部參考|內部使用/],
 ['47','教科書編製','64 65',/教科書|教科用書|送審教材/],
 ['48','館藏利用','65',/圖書館|博物館|檔案館|館藏/,/保存|修復|重製|複印|提供閱覽|複製/],
 ['53','無障礙利用','63 65',/點字|盲文|視障|聽障|視覺障礙|聽覺障礙|口述影像/],
 ['54','考試命題','65',/考試|命題|試卷|試題/,/學校|招生|試題|命題|考題|考卷/],
 ['59-1','合法重製物轉售','28-1 60',/合法|正版|國內取得|二手/,/轉手|再散布|二手出售|賣掉|轉售|轉賣|再賣/],
 ['32','匿名與別名期限','30 35',/藝名|匿名|筆名|別名/,/期限|幾年|年限|保護期/],
 ['11','僱傭約定','29-1 12',/雇主|僱主|雇用人|受僱人/,/著作人|版權歸屬|職務/],
 ['9','排除保護的標的','5 10-1',/法令|公文|標語|法規/,/標的|保護|著作權/],
 ['3','法律用語定義','5',/定義|何謂|法律上怎麼界定/,/公開|公眾|傳輸|表演|播送|發行|重製|散布/],
 ['6','衍生創作保護','28',/衍生著作|改編/,/原作權利|獨立保護|獨立受/],
 ['28','編輯權','7 37',/編輯|編成選集|彙編/,/同意|誰有權|授權|許可/],
 ['24','廣播播送','41 56',/電臺|電台|無線廣播/,/播放|播送|節目|權利/],
 ['26-1','網路隨選','22 28',/上網|網上|網路/,/點播|隨選|隨時收聽/],
 ['90-8','搜尋服務免責','90-4 90-7',/搜尋服務|搜尋引擎/,/連結|免責|移除/],
 ['90-7','儲存服務免責','90-4 90-9',/儲存|存放/,/平台|服務/,/免責|不負責任/],
 ['90-10','善意移除','90-9 90-11',/善意/,/移除|下架|刪除/],
 ['90-1','邊境查扣','90-2',/海關|邊境/,/查扣|扣押/],
 ['80-2','技術保護措施','90-3',/防盜拷|防拷|技術保護措施/],
 ['82-2','調解核定效力','82 82-1',/調解/,/核定|再行起訴|確定判決/]
]
rules53.push(...added54)
let back54=[],other54=[]
const tiers54=[
 '105 101 99 90-11 90-10 90-9 90-8 90-7 90-1 82-2 71 86 90 89 85 89-1',
 '3 9 40-1 45 44 47 48 53 54 59-1 39 41 70 32 35 31 33 34 30 64 65 60 55 46 80-2 82',
 '69 36 21 18 6 8 40 10-1 17 16 15',
 '37 12 11 28 26-1 26 24 22'
].map(g=>g.split(' ').map(n=>'L'+n))
function resolve54(s){
 let raw=matches53
 const level=x=>['L90-3','L90-12','L82-3','L82-1','L46-1','L29-1','L63','L56','L49','L7','L91-1','L92'].includes(x.k)?-1:x.k==='L31'||x.k==='L40-1'||x.title==='現場擴音演出'?0:x.k==='L26-1'&&/點播|隨選/.test(s)?2:x.title==='授權後權利變動'?1:tiers54.findIndex(g=>g.includes(x.k))<0?2:tiers54.findIndex(g=>g.includes(x.k))
 let target=s.split(/但想問|主要想問|重點是|想知道|我想問|請問|到底|究竟/).pop()
 let explicit=x=>target!==s&&x.words.some(w=>target.includes(w))
 raw.sort((a,b)=>Number(explicit(b))-Number(explicit(a))||level(a)-level(b)||b.words.length-a.words.length)
 matches53=raw.filter((x,i)=>raw.findIndex(y=>y.k===x.k)===i)
 let first=matches53[0]
 if(!first)return
 let background=x=>(level(first)<3&&level(x)===3&&!explicit(x))||
 (first.k==='L26-1'&&x.k==='L22')||(first.k==='L70'&&x.k==='L69')
 back54=matches53.slice(1).filter(background).map(x=>x.title)
 matches53=matches53.filter(x=>x===first||!background(x))
 other54=matches53.slice(1).map(x=>x.title)
 for(let re of [/唱片公司|唱片廠牌|出版社|雇主|員工|受雇|製作人/,/平台|串流|電台|電臺|法院|學校/,/翻唱|上傳|演唱會|演奏|廣告|曲庫/]){
 let w=s.match(re)?.[0];if(w&&!first.words.includes(w))back54.push(w)
 }
}

const concept55=[
 ['7','資料選擇與編排','5 6 28',/曲庫|歌單|資料庫|資料集|歌集|資料|曲目/,/分類|排序|編排|選擇|挑選|篩選|選曲/,/保護|創意|創作性|獨立|著作|版權/],
 ['90-3','技術保護與損害賠償','80-1 80-2 84 88-1 89-1 90-1',/防盜拷|防拷|技術保護措施|權利管理電子資訊|電子權利資訊/,/賠償|求償|連帶|損害/],
 ['56','播送前錄製與保存','24 41',/電台|廣播|電臺|電視|播送/,/預錄|事先錄|先錄|先行錄|台內設備|錄製物|錄音後|節目存檔/],
 ['26-1','隨選收聽','22 26 37',/隨時|自行選擇|自選|按需|掃碼|掃描/,/線上收聽|線上聽|點開|線上播放|線上看|串流/],
 ['46-1','教育目的播送與傳輸','46 24 26-1 64',/學校|教育機構|教師|老師/,/教育|教學|課程|授課/,/公開傳輸|公開播送|對外直播|公開直播/],
 ['49','新聞現場接觸作品','63 64 65',/新聞|時事|採訪|報導|記者/,/現場|拍到|錄到|收音|背景音樂|必要範圍|報導能用/],
 ['29-1','取得財產權後的權能','11 12 22 29',/出資人|雇用人|僱用人|雇主/,/取得|享有/,/專有權|哪些權能|專有什麼|專有的權/],
 ['63','例外利用與翻譯改作','46 51 52 53 64',/合法引用|合理引用|依規定引用|自用複製|授課利用|無障礙利用/,/翻譯|譯成|翻成|改作|改編/],
 ['70','強制授權銷售地域','69 71',/強制授權/,/國內銷售|境內銷售|在台銷售|在臺銷售|限國內|銷售地/],
 ['82-1','調解書送審','82 82-2',/調解/,/送審|送法院|法院審核|送請|送交法院/],
 ['82-3','調解與既有訴訟','82-1 82-2',/調解/,/撤回|已經起訴|已起訴|繫屬|訴訟中|偵查中/],
 ['90-12','通知文件程序','90-4 90-9 90-11',/侵權通知|回復通知|下架通知|聯繫窗口/,/應記載|補正|記載事項|通知格式|文件內容/],
 ['91-1','侵權物散布刑責','28-1 59-1 91',/盜版|侵權重製物|侵權複製物/,/散布|陳列|持有/,/刑責|處罰|徒刑/],
 ['92','公開利用刑責','24 26 26-1 28',/公開傳輸|公開演出|公開播送|改作/,/刑責|徒刑|刑事處罰/],
 ['84','排除與預防侵害','88 88-1',/侵害|侵權|盜版|盜用/,/制止|防止|預防|禁止繼續|排除/],
 ['10','完成即取得','10-1 13',/登記|註冊|申請版權/,/才有|要先|取得|開始|保護嗎/],
 ['88','民事賠償計算','84 89-1',/實際損失|實際損害|損害額|侵害所得|侵權所得/,/難以|舉證|計算|酌定|證明/]
]
rules53.push(...concept55)

const pairs53={}
for(let [k,,refs] of rules53)pairs53['L'+k]=[...new Set([...(pairs53['L'+k]||[]),...refs.split(' ').map(x=>'L'+x)])]
Object.assign(pairs53,{L28:['L6','L37'],L24:['L41','L37'],L16:['L13','L85'],L81:['L82','L37'],L52:['L64','L65'],L88:['L89-1','L84'],L7:['L5','L37'],'L7-1':['L22','L26-1'],L29:['L60'],L6:['L28'],L17:['L85','L18'],L84:['L88','L88-1']})
const law55=k=>/^L\d/.test(k)&&D[k]&&!D[k].raw.includes('（刪除）')
const net55={},trail55=[]
function numeral55(n){
 const digits='零一二三四五六七八九',t=Math.floor(n%100/10)
 return (n>=100?'一百'+(n%100>0&&n%100<10?'零':''):'')+(t?(t===1&&n<100?'':digits[t])+'十':'')+(n%10?digits[n%10]:'')
}
function edge55(a,b,kind){
 if(a===b||!law55(a)||!law55(b))return
 ;(net55[a]??={})[b]??=kind
}
const names55={}
for(let k of keys.filter(law55))names55['第'+k.slice(1).split('-').map(Number).map(numeral55).join('條之')+(k.includes('-')?'':'條')]=k
for(let k of keys.filter(law55)){
 for(let m of D[k].raw.replace(/\s/g,'').matchAll(/第[一二三四五六七八九十百零]+條(?:之[一二三四五六七八九十]+)?/g)){
 let b=names55[m[0]]
 if(b){edge55(k,b,'本條提及');edge55(b,k,'其他條文提及本條')}
 }
}
for(let [k,arr] of Object.entries(pairs53))for(let b of arr){edge55(k,b,'延伸閱讀');edge55(b,k,'延伸閱讀')}
for(let group of ['11 12 29-1','7 28 6','15 16 17 18 19 21','22 24 26 26-1','30 31 32 33 34 35','36 37 39 40-1','52 63 64 65','69 70 71','80-1 80-2 90-3','82 82-1 82-2 82-3 82-4','84 85 88 88-1 89 89-1','90-4 90-7 90-8 90-9 90-10 90-11 90-12']){
 const ns=group.split(' ').map(n=>'L'+n)
 for(let a of ns)for(let b of ns)edge55(a,b,'延伸閱讀')
}
for(let k of keys.filter(law55))for(let j of keys.filter(law55))if(D[k].g===D[j].g&&Math.abs(keys.indexOf(k)-keys.indexOf(j))<=2)edge55(k,j,'同章節鄰近條文')
function open55(k){
 const box=$('#net55'),groups=['本條提及','其他條文提及本條','延伸閱讀','同章節鄰近條文']
 let edges=Object.entries(net55[k]||{})
 const title=j=>D[j].t+' '+(short[j]||'')
 box.innerHTML='<div class="bar55"><button data-prev55 '+(trail55.length<2?'disabled':'')+'>← 上一條</button><strong>法條關聯網</strong><button data-exit55>關閉</button></div><div class="hub55"><b>'+title(k)+'</b><p>'+esc(plain[k]||'')+'</p><button data-read55="'+k+'">查看條文</button>　<a target="_blank" rel="noopener" href="'+D[k].u+'">官方原文 ↗</a></div><small>點選下方條文繼續查閱。明示條號由文字擷取，未展開區間及「前條」等指代。延伸閱讀為編輯整理。</small>'+groups.map(g=>{
 let list=edges.filter(e=>e[1]===g)
 return !list.length?'':'<h4>'+g+' · '+list.length+'</h4><div class="nodes55">'+list.map(([j])=>'<button data-next55="'+j+'">'+title(j)+'</button>').join('')+'</div>'
 }).join('')+(!edges.length?'<p>本條尚無連結。</p>':'')
 if(!box.open)box.showModal()
 box.scrollTop=0
}
$('#net55').onclick=e=>{
 const z=e.target.closest('button')?.dataset
 if(!z)return
 if(z.next55){trail55.push(z.next55);open55(z.next55)}
 if('prev55'in z&&trail55.length>1){trail55.pop();open55(trail55.at(-1))}
 if('exit55'in z)$('#net55').close()
 if(z.read55){$('#net55').close();if(reading){key=z.read55;draw();show(key,true);locate()}else startRead(z.read55)}
}
function netButton55(k){return law55(k)?'<button class="netbtn55" data-net55="'+k+'">法條關聯網 · '+Object.keys(net55[k]||{}).length+' ↗</button>':''}
const askList56=[
 [/代表|善意第三人/,/人格權|財產權|署名|共有/, '代表行使哪種權利？',{'共有財產權':'40-1','著作人格權':'19'}],
 [/合寫|共同創作|共創|一起寫/,/人格權|期限|保護期|比例|持分|分開|能否分離|占比|誰過世/, '要確認哪個問題？',{'分配持分':'40','授權決策':'40-1','保護期間':'31','共同著作認定':'8'}],
 [/委託|出資|接案|正職|雇主|員工|公司請|公司找|公司給|付錢請/,/代表|代理人|犯罪|罰金|專有權|職務|上班|外包|自由音樂人|聘用|受雇|受僱/, '創作人和公司是什麼關係？',{'職務內創作':'11','獨立接案':'12'}],
 [/未發表|未公開|尚未發表/,/強制執行|期限|幾年|五十年|保護期|第一次|首次/, '想確認哪件事？',{'首次公開':'15','授權範圍':'37','財產權移轉':'36'}],
 [/調解/,/送法院|送審|調解書送|送請|送交/, '想查哪個調解階段？',{'申請調解':'82','核定效力':'82-2','已起訴案件':'82-3','撤銷調解':'82-4'}],
 [/強制授權/,/銷售地|國內|海外|國外|出口|規費|撤銷|廢止|資料造假|何時|報酬|多久|發行/, '想查強制授權的哪一面？',{'申請與報酬':'69','販售地域':'70','違反許可條件':'71'}],
 [/改編|重新填詞|改寫|翻譯|編曲/,/受雇|職務|著作人|合法引用|依規定引用|人格權|署名|名譽|教科書/, '想確認哪一層權利？',{'原作改作權':'28','新作獨立保護':'6','約定利用範圍':'37'}],
 [/引用|擷取|取樣/,/合法引用|依規定引用|標示|註明|明示|出處|因素|衡量|侵權所得/, '想查哪種利用條件？',{'引用範圍':'52','標明出處':'64','合理使用判斷':'65'}],
 [/播放|放歌|試聽|播歌|播音樂|公開使用|播放權|網路播放|播出/,/電台|電臺|電視台|店內|商場|餐廳|喇叭|現場|隨選|點播|合約|期限|範圍|付費|授權/, '聽眾怎麼聽到音樂？',{'現場或店內':'26','廣播電視':'24','自行點播':'26-1'}],
 [/求償|損害賠償|賠償責任/,/通知|善意|防盜拷|時效|連帶|金額|計算|賠償額|侵害所得/, '要查哪一類救濟？',{'財產損害':'88','人格損害':'85','求償時效':'89-1'}],
 [/下架|平台刪除|移除歌曲/,/善意|不實|回復通知|取下後|補正/, '下架後想處理什麼？',{'要求回復':'90-9','善意移除':'90-10','不實通知':'90-11'}],
 [/買斷|版權歸誰|版權交易|使用權|轉手|買歌/,/受雇|上班|出資人|非專屬|專屬|契約|轉讓|錄音物|合法重製物/, '交易的內容是什麼？',{'移轉財產權':'36','授權使用':'37','購買實體唱片':'59-1'}],
 [/保護期|保護期限|版權多久|版權期限/,/共同|合寫|死亡|作者|錄音|法人|筆名|匿名|藝名|表演/, '想查哪種作品？',{'個人詞曲':'30','共同詞曲':'31','公司為作者':'33','錄音或表演':'34'}]
]
let answer56='',answerQuery56='',ask56=null,links56=[]
function link56(k,s){
 const common={'52':'64 65','55':'26','89-1':'88','6':'28','60':'29','59-1':'28-1','70':'69','56':'24','90-7':'90-4','90-8':'90-4','90-5':'90-4','90-6':'90-4','90':'88','19':'21','43':'42','96':'64','91-1':'28-1','71':'69','88-1':'84','66':'65'}
 let ids=[]
 const add=(re,v)=>{if(re.test(s))ids.push(...v.split(' '))}
 if(k==='40')add(/共同|合寫|一起|拆開/,'8')
 if(k==='40-1')add(/質權|設質|質押/,'39')
 if(k==='11'||k==='12')add(/財產權|權利|使用|利用/,'29-1')
 if(k==='29-1')add(/出資/,'12')
 if(k==='29-1')add(/僱主|雇主/,'11')
 if(k==='21'||k==='15'||k==='37')add(/賣|轉讓|移轉|易主|讓與/,'36')
 if(k==='15')add(/授權/,'37')
 if(k==='18')add(/名字|署名|姓名/,'16')
 if(k==='86')ids.push('18','85')
 if(k==='36'||k==='28'||k==='26-1'||k==='45'||k==='46'||k==='51')add(/錄製|重製|影印|複製|側拍|印給|錄成|掃描/,'22')
 if(k==='28') {add(/編輯|選集/,'7');add(/授權|許可|發行/,'37')}
 if(k==='41'||k==='46-1'||k==='26')add(/播送|廣播|電台|電臺/,'24')
 if(k==='26-1'||k==='46-1'||k==='46')add(/公開傳輸|上網|點播|線上|串流/,'26-1')
 if(k==='64')add(/罰金|罰則|處罰/,'96')
 if(k==='64'||k==='63'){add(/引用|引文|樂評/,'52');add(/教科書/,'47')}
 if(k==='71')add(/境外|海外|國外|出口/,'70')
 if(k==='90-3'){add(/防盜拷|防拷/,'80-2');add(/電子資訊/,'80-1')}
 if(k==='90-12')add(/下架|回復通知/,'90-9')
 if(k==='37') {add(/改編|改作|填詞/,'28');add(/上架|隨選|串流|公開傳輸/,'26-1')}
 if(k==='22') {add(/上傳|上架|公開傳輸/,'26-1');add(/現場演唱|演奏/,'26')}
 if(k==='88')add(/時效|年內/,'89-1')
 if(k==='26')add(/非營利|免費|公益/,'55')
 if(k==='84')add(/求償|賠償/,'88')
 if(k==='65')add(/引用/,'52')
 return [...new Set([...ids,...(common[k]||'').split(' ')].filter(n=>n&&n!==k).map(n=>'L'+n))]
}
let gap56=0
let topics57=[],chosen57='',compound57=false
const issues57=[
 ['19','共同人格權代表',/代表/,/人格權|姓名表示|署名/],
 ['30','個人作品存續',/個人創作|個人作品|單一作者/,/死後|過世/,/期限|年限|存續|多久/],
 ['90-12','通知補正',/補正|應記載事項/],
 ['90-9','回復流程',/回復通知|恢復上架|恢復音檔/],
 ['90-11','不實通知',/不實通知|虛假通知|冒名通知/],
 ['90-3','技術措施求償',/防盜拷|防拷|權利管理電子資訊/,/賠償|求償|連帶/],
 ['82-4','撤銷調解',/調解/,/無效|撤銷/],
 ['71','許可失效',/強制授權/,/不符許可|方式不同|做法不同|違反許可|未依許可|撤銷|廢止/],
 ['96','出處罰則',/出處/,/罰則|罰金|處罰/],
 ['85','人格權救濟',/恢復名譽|非財產損害|精神賠償/],
 ['89-1','求償期間',/求償時效|賠償時效|請求權時效/],
 ['84','防止或排除',/制止侵害|排除侵害|防止侵害/],
 ['88','財產賠償',/賠償計算|財產損害|侵害所得|損害賠償額/],
 ['17','禁止不當改動',/不當改動|損害名譽|有損.{0,6}名譽/],
 ['21','人格權專屬',/人格權/,/繼承|移轉|轉讓/],
 ['15','同意公開',/未發表|未公開|尚未公開/,/同意公開|首次公開|公開發表權/],
 ['48-1','論文摘要',/論文|研究報告/,/摘要/],
 ['51','私人複製',/個人複製|自用複製|自用影印/],
 ['55','非營利利用',/免費|非營利|免門票/,/無酬|志工|晚會|公益|無報酬/],
 ['64','出處',/明示出處|標示出處|註明出處/],
 ['52','引用',/引用範圍|引用要件|引用歌詞|歌詞引用/],
 ['40','持分處理',/合寫|共同著作|共同創作/,/放棄|拋棄|沒有繼承人|無繼承人|持分分配/],
 ['11','職務創作',/正職|僱用契約|雇用契約|受僱/,/主管指示|職務|工作內容/],
 ['32','匿名期限',/匿名|未署名|不具名/,/存續期間|保護年限|期限/],
 ['43','期滿利用',/自由利用|自由演奏|自由使用/,/消滅|失效|過期|屆滿/],
 ['6','衍生作品保護',/改編|改作|衍生/,/自己的著作權|獨立保護|獨立受|獨立享有/],
 ['3','名詞定義',/名詞區別|用語定義|法律定義|定義差異/],
 ['5','著作種類',/著作例示|著作類別|著作種類/],
 ['22','重製',/掃描|數位化|錄影重製|錄音重製|重製權|複製權|重製行為/],
 ['26-1','公開傳輸',/自行挑歌|自行選歌|隨選收聽|點播|公開傳輸|上傳供/],
 ['26','公開演出',/公開演出|現場演出|現場演唱|現場演奏/],
 ['24','公開播送',/公開播送|無線廣播|電視播出/],
 ['28','改作',/改作權|改編權|翻譯權/],
 ['37','授權範圍',/授權範圍|再授權|轉授權|授權地域/]
]
function prioritize57(s){
 let pool=results.slice(0,3)
 const extra=issues57.filter(([n,t,...rs])=>['19','30','85','17','89-1','90-11','90-9','64','52','88','84','22','26-1','26','24','28','37'].includes(n)&&rs.every(r=>r.test(s)))
 const fill=extra.filter(([n])=>!pool.includes('L'+n)&&(['19','30','85'].includes(n)||extra.length>1&&/先查|先看|主要|另外|再查|優先|一併/.test(s)))
 if(fill.length){
 const ids=fill.slice(0,2).map(x=>'L'+x[0])
 for(let id of ids)ranks[id]??={rank:1,hits:[]}
 results=[...new Set([results[0],...ids,...results])]
 pool=results.slice(0,3)
 links56=pool.slice(1).filter(law55)
 }
 const explicit=query.split(/主要想查|優先確認|優先查|先確認|先查|重點是|主要想問|主要查|先看|首要問題是/).at(-1)
 const lead=explicit===query?'':norm(explicit.split(/，|。|；|、|另外|再查|然後|其次|以及|之後|並|和/)[0])
 let list=issues57.filter(([n,t,...rs])=>pool.includes('L'+n)&&rs.every(r=>r.test(s)))
 topics57=list.map(([n,t])=>['L'+n,t])
 compound57=extra.length>1||list.length>1||/主要想問|先看|再看|優先確認|主要想查|並查|另想|另外|一併|先查|之後再|同時|還涉及|以及|也要查|一起看|再查|並想/.test(s)
 const direct=lead&&list.find(([n,t,...rs])=>rs.some(r=>r.test(lead)))
 let choice=direct||list.find(([n])=>!['24','26','26-1','28','37','52','64','22'].includes(n)||n==='22'&&/掃描|數位化/.test(s)||n==='26-1'&&/自行挑歌|自行選歌/.test(s))
 if(!choice||!direct&&matches53[0]?.k===results[0]&&!['90-3','82-4','96','85','21','15','40','48-1','71','11','6','32','43'].includes(choice[0]))return
 let id='L'+choice[0]
 if(id===results[0])return
 chosen57=(direct?'明示優先 · ':'具體條件 · ')+choice[1]
 results=[id,...results.filter(k=>k!==id)]
 links56=results.slice(1,3).filter(law55)
 intent53=chosen57;limits53=choice.slice(2).map(r=>s.match(r)[0]);other54=[...new Set([...topics57.map(x=>x[1]),...matches53.map(x=>x.title)])].filter(t=>t!==choice[1])
}

function revise56(){
 topics57=[];chosen57='';compound57=false
 ask56=null;links56=[];gap56=0
 if(!query||number()||!results.length||method===1||!expanded||!inScope('L'))return
 const s=norm(query)
 ask56=askList56.find(([yes,no])=>yes.test(s)&&!no.test(s))
 const pick=answerQuery56===query&&ask56?.[3][answer56]
 let k=pick?'L'+pick:results[0]
 if(!law55(k)&&!ask56)return
 const alternatives=ask56&&!pick?Object.values(ask56[3]).map(n=>'L'+n).filter(j=>j!==k):[]
 alternatives.sort((a,b)=>(results.includes(a)?results.indexOf(a):999)-(results.includes(b)?results.indexOf(b):999))
 const rel=link56(k.slice(1),s)
 const next=results.find(j=>j!==k)
 gap56=(ranks[k]?.rate||0)-(ranks[next]?.rate||0)
 links56=[...new Set([...rel,...alternatives])].slice(0,2)
 if(!pick&&matches53.length>1&&results[1]&&law55(k))links56=[...new Set([results[1],...links56])].slice(0,2)
 for(let j of [k,...links56])ranks[j]??={rank:1,hits:[]}
 results=[...new Set([k,...links56,...results])]
 if(!pick)prioritize57(s)
 if(pick){intent53='已選 · '+answer56;other54=[];limits53=[];matches53=matches53.filter(x=>x.k===k)}
}
function confidence55(){
 let a=results[0],b=results[1],r=ranks[a],e=$('#confidence55'),box=$('#ask56')
 e.textContent='';box.innerHTML=''
 if(!query)return
 const pick=ask56&&answerQuery56===query&&answer56
 let level='中',why='候選接近，建議對照'
 if(!a){level='低';why='無文件結果，請放寬條件'}
 else if(number()===a){level='高';why='精確條號'}
 else if(pick)why='依補充條件定位，仍需核對'
 else if(ask56){level='低';why='條件未明，可選下方情境'}
 else if(method===2&&expanded&&law55(a)){
 if(compound57||chosen57){level='中';why='請核對核心爭點與補充條文'}
 else if(gap56>=.08&&r?.rate>=.60&&matches53.length<=1){level='高';why='原始分數明顯領先'}
 else if(gap56<.035&&!matches53.length&&!r?.action){level='低';why='缺少區別線索，請補充情境'}
 else if(matches53.length>1)why='有多項爭點，請核對'
 else if(gap56<0)why='條件優先，原分數未領先'
 else why='請對照原文與相關條件'
 }else if(!r?.rate&&!r?.action&&!r?.hits?.length&&!matches53.length){level='低';why='有效線索較少'}
 else why='請核對原文及適用條件'
 e.dataset.level=level;e.textContent='文件首筆信心 '+level+' · '+why
 if(compound57&&topics57.length>1)other54=[...new Set([...other54,...topics57.filter(v=>v[0]!==a).map(v=>v[1])])].filter(t=>!intent53.includes(t))
 if(ask56)box.innerHTML='<strong>'+ask56[2]+'</strong>'+Object.keys(ask56[3]).map(x=>'<button data-choice="'+x+'" aria-pressed="'+(pick===x)+'">'+x+'</button>').join('')+'<button data-choice="">'+(pick?'清除條件':'暫不確定')+'</button>'
}
$('#ask56').onclick=e=>{
 let a=e.target.closest('button');if(!a||a.hasAttribute('data-reopen'))return
 answerQuery56=query;answer56=a.dataset.choice;mode=1;run()
 if(!answer56)$('#ask56').innerHTML='<button data-reopen>重新選擇條件</button>'
}
$('#ask56').addEventListener('click',e=>{if(e.target.hasAttribute('data-reopen'))confidence55()})
function joint56(){
 const target=[...new Set($('#target56').value.normalize('NFKC').replace(/第|§/g,'').replace(/條之|之|－/g,'-').replace(/條/g,'').trim().split(/[、,，\s]+/).map(x=>'L'+x))]
 const output=$('#output56')
 if(target.length<2||target.length>3||!target.every(law55)){output.textContent='請填 2 至 3 個不同且未刪除的條號，例 52、64';return}
 output.innerHTML=[...document.querySelectorAll('#grid>div')].map((col,i)=>{
 let top=[...col.querySelectorAll('button[data-pick]')].map(b=>b.dataset.pick).filter(k=>/^[LGS]/.test(k)).slice(0,3)
 let hit=target.filter(k=>top.includes(k))
 return '<div><b>'+methods[i]+' '+hit.length+'/'+target.length+' '+(hit.length===target.length?'聯合命中':'未集齊')+'</b>　'+target.map(k=>'§'+k.slice(1)+(top.includes(k)?' 第'+(top.indexOf(k)+1)+'名':' 未進前三')).join('、')+'</div>'
 }).join('')
}
$('#evaluate56').onclick=joint56
$('#target56').onkeydown=e=>{if(e.key==='Enter')joint56()}
function identify53(){
 let s=norm(query)
 back54=[];other54=[];matches53=[];intent53='';limits53=[]
 if(!query||number()||method===1||!expanded)return
 for(const [id,title,more,...rules] of rules53){
 const words=rules.map(r=>s.match(r)?.[0])
 if(words.every(Boolean))matches53.push({k:'L'+id,title,words})
 }
 resolve54(s)
 if(matches53.length){
 intent53=matches53[0].title;limits53=matches53[0].words
 }else{
 let goals=[['期限與起算',/期限|期間|何時|多久|起算|屆滿/],['歸屬與持分',/歸誰|屬於誰|持分|分潤|比例|歸屬/],['救濟與責任',/求償|救濟|侵權|損害|責任/],['利用與授權',/授權|許可|同意|播放|傳輸|出租/]]
 intent53=goals.find(g=>g[1].test(s))?.[0]||detected52[0]?.[0]||''
 limits53=s.match(/未公開|已發表|非營利|不收費|付費|免費|專屬|國內|海外|個人|共同|共有|只限|不得|未經同意|未約定|例外|幾次|幾年/g)||[]
 }
}
const inScope=k=>reading?k[0]===doc:sources53.includes(k[0])
function filter(){
 baseFilter53();identify53()
 if(!reading&&sources53!=='LGS'){
 results=results.filter(inScope);questions=questions.filter(i=>refs(i).length)
 }
 if(matches53.length){
 const priority=matches53.filter(x=>inScope(x.k)).slice(0,2).map(x=>x.k)
 for(let k of priority)if(!ranks[k])ranks[k]={rank:0,hits:matches53.find(x=>x.k===k).words}
 results=[...new Set([...priority,...results])]
 }
 revise56()
}
function primary53(){
 if(number())return number()
 if(!query)return ''
 return results.find(k=>/^L\d/.test(k)&&!D[k].raw.includes('（刪除）'))||''
}
function role53(k){
 if(!/^L\d/.test(k)||!query)return ''
 let mainLaw=primary53()
 if(k===mainLaw)return '主要法條'
 if(links56.includes(k)||pairs53[mainLaw]?.includes(k)||matches53.slice(1).some(x=>x.k==k))return '補充法條'
 return ''
}
function chip53(k){
 let role=role53(k)
 return role?'<span class="law53 '+(role==='主要法條'?'first53':'')+'">'+role+'</span>':''
}
function group53(arr){
 let primary=arr.find(k=>/^L\d/.test(k))
 return arr.map(k=>ref(k,/^L\d/.test(k)?k===primary?'主要法條':'補充法條':types[k[0]],false)).join('')
}
function render53(){confidence55();
 $('#scope53').innerHTML=[['LGS','全部'],['L','法律'],['G','指引'],['S','函釋']].map(([k,t])=>'<button data-src="'+k+'" aria-pressed="'+(k==='LGS'?sources53===k:sources53!=='LGS'&&sources53.includes(k))+'">'+t+'</button>').join('')+'<small>可複選</small>'
 $('#context53').textContent=intent53?(matches53.length?'核心爭點　':'查詢意圖　')+intent53+(limits53.length?'　｜　條件線索　'+[...new Set(limits53)].join('、'):'')+(other54.length?'　｜　其他爭點　'+other54.join('、'):'')+(back54.length?'　｜　背景線索　'+back54.join('、'):''):'' 
}
$('#scope53').onclick=e=>{
 let k=e.target.dataset.src;if(!k)return
 let set=sources53==='LGS'?'':sources53
 sources53=k==='LGS'?'LGS':Array.from('LGS').filter(t=>t===k?!set.includes(t):set.includes(t)).join('')||'LGS'
 mode=1;submitSearch53()
}
async function submitSearch53(){
 await submitSearch(false,true);if(!reading){mode=1;run()}
}

function baseFilter53(){
 legacy();enrich();let scores=cache.get(query);if(!query||number()||!scores||!method)return;
 function sort(group,old){
 let a=[];
 for(let id of group){
 let sim=scores[id]||0,kw=keywordMass(id),sem=sim>=.455;
 if(!sem&&!(method===2&&kw))continue;
 let rate=method===1?sim:kw?0.80*sim+.20*kw:0.95*sim+.05*fragments(id);
 if(method===2){
 const match=ranks[id]
 if(match?.concept){
 const base=match.base?.80*sim+.20*match.base:.95*sim+.05*fragments(id)
 rate=Math.min(rate+limit52(match),base+limit52(match))
 }
 rate=Math.max(.001,Math.min(1,rate+adjustment(id)))
 }
 let r=ranks[id]||{hits:[]};r.rank=1-rate;r.rate=rate;r.sim=sim;r.kw=kw;ranks[id]=r;a.push(id)
 }
 a.sort((i,j)=>ranks[j].rate-ranks[i].rate);
 return a.filter((k,i)=>i<12&&ranks[k].rate>=ranks[a[0]].rate-.24||method==2&&ranks[k].kw)
 }
 results=sort(keys.filter(inScope),results);
 questions=sort(Q.map((q,i)=>i).filter(i=>!topic||Q[i][0]==topic),questions);
}
function badge(id){
 const rule=matches53.find(x=>x.k===id)
 return chip53(id)+(id===results[0]&&chosen57?'<span class="reason r1">'+chosen57+'</span>':'')+(links56.includes(id)?'<span class="reason">條件分支或關聯條文</span>':'')+(rule?'<span class="reason r1">條件相符 · '+rule.title+'</span>':'')+score53(id)}
function score53(id){
 let r=ranks[id];if(r?.action)return '<span class="reason r1">'+(r.rate?'混合 '+Math.round(r.rate*100)+' 分 · ':'')+esc(r.action)+' → '+esc(short[id])+'</span>';if(!r?.rate)return r?.concept?'<span class="reason r2">專業詞 · '+esc(r.hits.join(' ＋ '))+'</span>':r?.partial?'<span class="reason">斷詞 · '+esc(r.hits.join(' ＋ '))+'</span>':originalBadge(id);
 return '<span class="reason r'+(method===1?1:0)+'">'+methods[method]+' '+Math.round(r.rate*100)+' 分'+(method===2&&r.kw?' · '+esc(r.hits.join(' ＋ ')):' · 語意相近')+'</span>'
}
function updateButtons(){
 document.querySelectorAll('[data-method]').forEach((b,i)=>b.setAttribute('aria-pressed',i==method));
 $('#expand').disabled=method===1;$('#compare').disabled=false;
 $('#hint').textContent=notice||(number()?'精確條號優先':!query?'輸入問題或試用範例':!method?'斷詞、詞彙與文件類型排序':method===1?'依語意相似度排序':'方案 D · 行為與詞彙辨識')
}
async function submitSearch(compare=false,sourceSwitch=false){
 const ticket=++epoch;input.blur();query=input.value.trim();if(!reading&&query!==answerQuery56)answer56=answerQuery56='';if(reading&&number())doc='L';if(!sourceSwitch&&!reading&&number()&&!sources53.includes('L'))sources53='L';
 notice='';if((method||compare)&&query&&!number()&&!cache.has(query)){
 notice=session?'比對文件中…':'載入本機中文模型中…';updateButtons();
 try{await new Promise(r=>setTimeout(r,30));await encode(query)}catch(e){if(ticket!=epoch)return;console.warn(e);notice='模型無法使用，已改用關鍵字搜尋';method=0;compare=false}
 if(ticket!=epoch)return; if(method||compare)notice=''
 }
 run(true);if(compare&&query)compareAll()
}
function compareAll(){
 let was=method,cols='';
 for(let m=0;m<3;m++){method=m;filter();
 let block=(items,isq)=>'<h4>'+(isq?'問題摘要':'文件')+' · '+items.length+'</h4>'+ (items.slice(0,5).map((id,i)=>'<button data-pick="'+id+'" data-algo="'+m+'"><b>'+(i+1)+'</b><span>'+esc(isq?Q[id][1]:label(id))+badge(id)+'</span></button>').join('')||'<small>沒有符合條件的結果</small>');
 cols+='<div><h3>'+methods[m]+'</h3>'+(!reading?block(questions,true):'')+block(results,false)+'</div>'
 }
 method=was;filter();$('#what').textContent='「'+query+'」 · '+(reading?names[doc]:Array.from(sources53).map(k=>types[k]).join('、'));if(ask56&&answer56&&answerQuery56===query)$('#what').textContent+=' · '+answer56+'（僅關鍵字及混合）';$('#grid').innerHTML=cols;links51();$('#output56').textContent='';if($('#target56').value.trim())joint56();$('#cmp').showModal();$('#cmp').scrollTop=0
}
$('#grid').onclick=e=>{let a=e.target.closest('button');if(!a)return;$('#cmp').close();method=+a.dataset.algo;let id=a.dataset.pick;mode=/^\d+$/.test(id)?0:1;filter();active=mode?-1:+id;key=mode?id:refs(active)[0];draw();show(key,!!mode);if(mode)locate();else{let el=$('.open');if(el)left.scrollTop+=el.getBoundingClientRect().top-$('#tools').getBoundingClientRect().bottom-8}}
$('#compare').onclick=()=>{if(!input.value.trim()){input.value=examples[0]}submitSearch(true)}
$('#samples').onclick=()=>{let i=examples.indexOf(input.value.trim());input.value=examples[(i+1)%examples.length];submitSearch()}
document.querySelectorAll('[data-method]').forEach(b=>b.onclick=()=>{method=+b.dataset.method;submitSearch()})

run();

async function copy7(b,v){
 const text=b.textContent
 try{await navigator.clipboard.writeText(v);b.textContent='已複製'}catch{b.textContent='無法複製'}
 setTimeout(()=>b.textContent=text,1600)
}
function openLaw7(k){
 if(!D[k])return
 startRead(k)
}
main.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||!key||!D[key])return
 if(b.hasAttribute('data-share'))copy7(b,D[key].t+'\n'+D[key].raw+'\n'+D[key].u+'\n'+location.origin+'/#/documents/'+key)
 if(b.hasAttribute('data-asklaw'))window.askLaw7(key)
})
$('#qa').addEventListener('click',()=>history.replaceState(null,'','#/search'))
$('#read').addEventListener('click',()=>history.replaceState(null,'','#/documents/'+(key||'L')))
function linkHome(){
 const logo=$('header > svg'),title=$('header > h1')
 const home=document.createElement('a')
 home.href='/'
 home.setAttribute('aria-label',title.textContent+' 首頁')
 home.style.cssText='display:flex;align-items:center;gap:inherit;color:inherit;text-decoration:none'
 const style=document.createElement('style')
 style.textContent='@media(max-width:830px){header a > svg{display:block;width:29px}}'
 document.head.append(style)
 logo.before(home)
 home.append(logo,title)
}
linkHome()
function navigate7(){
 const parts=location.hash.split('/')
 if(parts[0]!='#')return
 if(parts[1]==='ai'){$('#launch60').click();return}
 if($('#ai60').open)$('#ai60').close()
 if(parts[1]==='documents')openLaw7(Object.hasOwn(D,parts[2])?parts[2]:'L')
 else if(reading)$('#qa').click()
}
addEventListener('hashchange',navigate7);addEventListener('load',navigate7)
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
