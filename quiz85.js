// 題目與解析是編輯撰寫的虛構情境。依據沿用站內文件 ID，原文由閱讀器提供。
const quizSets85=[
 {name:'創作與歸屬',items:[
  {
   question:'小晴剛畫完一幅原創插畫，還沒給任何人看。她通常何時取得著作權？',
   options:['第一次公開貼圖時','完成插畫時','辦好著作權登記時'],answer:1,
   why:'這幅畫完成時，小晴原則上就享有著作權。即使只存在自己的平板裡，也不必等到公開發表或辦理登記。',refs:['L10']
  },
  {
   question:'兩人都想寫「貓咪在夜市辦案」的故事。著作權主要保護其中哪一項？',
   options:['讓貓咪當偵探的點子','把夜市當作故事舞台的構想','作者獨創的對白與情節描寫'],answer:2,
   why:'貓偵探和夜市是故事構想，別人也可以從這些點子出發。著作權保護的是作者用對白和情節寫出來的具體表達。',refs:['L10-1']
  },
  {
   question:'阿哲用 AI 輔助畫海報。依智慧局函釋，判斷圖畫能否受著作權保護，最該看什麼？',
   options:['阿哲在畫面表達上投入了哪些創意','阿哲是否購買商用方案','產生圖片前輸入了幾次指令'],answer:0,
   why:'先看阿哲實際創作了哪些部分，例如他親手繪製的角色與構圖。若畫面完全由 AI 獨立生成，沒有人類創意投入，依這份函釋就無法享有著作權。商用條款要另外看。',refs:['S1140522c']
  },
  {
   question:'小文是公司的受雇編輯，在職務上寫了一篇原創專欄。雙方沒有另作約定，權利怎麼分？',
   options:['公司是著作人，也享有著作財產權','小文是著作人，公司享有著作財產權','小文是著作人，也享有著作財產權'],answer:1,
   why:'職務上完成的著作，預設由受雇人擔任著作人，雇用人享有著作財產權。若有契約，記得分別核對這兩項約定。',refs:['L11']
  },
  {
   question:'書店付費委託獨立插畫家畫店卡，雙方沒有僱傭關係，也沒約定權利歸屬。誰享有著作財產權？',
   options:['付費的書店','書店和插畫家各一半','受委託的插畫家'],answer:2,
   why:'在這個委託案裡，插畫家是著作人，未約定歸屬時也享有著作財產權。書店作為出資人，依法仍得利用這幅畫。',refs:['L12']
  },
  {
   question:'小庭用筆名出版小說。她想證明原稿由自己完成，最值得保留哪份資料？',
   options:['書店的銷售排行','各版草稿、修改紀錄與往來信件','讀者對封面的評分'],answer:1,
   why:'智慧局建議保存創作過程和發行資料。草稿與修改時間有助於說明作品如何形成，發生爭議時仍須綜合證據判斷。',refs:['X1','L10']
  },
  {
   question:'畫家發現一張 AI 圖也用了他常畫的水彩風格。依智慧局函釋，接下來要比對什麼？',
   options:['兩張圖的檔案大小','兩位使用者的軟體版本','是否取用了原畫受保護的具體表達'],answer:2,
   why:'相同畫風本身不足以判斷侵權。要比較實際畫面，看看是否重現原作有創意的表達。訓練素材的使用則是另一個問題。',refs:['S1111212','L10-1']
  },
  {
   question:'小傑取得授權，把小說改編成有創意的舞臺劇本。新劇本和原作的關係是什麼？',
   options:['劇本可獨立受保護，原作權利仍在','新劇本完成就取代原作的權利','只有原作者能享有劇本的著作權'],answer:0,
   why:'具有創作性的改編劇本屬於衍生著作。想利用劇本時，也要留意它所沿用的原著內容。',refs:['L6']
  },
  {
   question:'策展人把百篇散文編成選集。哪一部分最能說明這本書可能構成編輯著作？',
   options:['印製的冊數特別多','選文和編排展現獨特構思','所有紙張都由策展人購買'],answer:1,
   why:'選哪些文章、用什麼順序串起主題，都可能展現創意。選集受保護時，各篇散文的原有權利仍然保留。',refs:['L7']
  },
  {
   question:'舞者為既有樂曲登臺表演。表演本身和樂曲的保護有什麼關係？',
   options:['表演可獨立受保護，樂曲仍有原來的權利','舞者因此取得樂曲的著作財產權','只有作曲者的演出能受保護'],answer:0,
   why:'法律把表演人對既有作品或民俗創作的演出獨立保護。演出和被演出的作品要分開看。',refs:['L7-1']
  },
  {
   question:'兩人合作出書，哪個情境最符合「共同著作」？',
   options:['各寫一篇能單獨刊登的文章','一人出資，另一人獨自寫作','一起創作同一篇小說，兩人的創作無法分開利用'],answer:2,
   why:'共同著作的關鍵在於共同創作，且各自的創作無法分開使用。兩篇獨立文章合訂成書，仍可以各自發表。',refs:['L8']
  },
  {
   question:'編輯製作法規手冊，哪一部分依法不得作為著作權的標的？',
   options:['依法公布的法律條文','編輯原創的逐條解說','繪者獨創的封面插畫'],answer:0,
   why:'法律條文本身列在排除清單中。手冊裡另外創作的解說和插畫，仍應各自判斷。',refs:['L9']
  },
  {
   question:'記者報導颱風動態。哪種內容屬於法律明列排除的新聞報導？',
   options:['有獨到分析的防災專欄','只傳達停班時間等事實的文字快訊','攝影師精心構圖的現場照片'],answer:1,
   why:'這項排除針對單純傳達事實的新聞文字。報導中的創意評論、照片，不能一併視為不受保護。',refs:['L9','S1130802b']
  },
  {
   question:'補習班整理考試資料，哪一種試題明列在著作權法第 9 條的排除範圍？',
   options:['老師自編的模擬卷','出版社原創的趣味問答','依法令舉行的考試試題及備用試題'],answer:2,
   why:'要看考試舉辦的依據。市售模擬題與自編解析是否受保護，仍要另外判斷。',refs:['L9']
  },
  {
   question:'插畫家在原稿上依慣例簽了本名。依法律，這個署名有什麼作用？',
   options:['推定她是著作人，仍能提出反證','證明她從未授權他人','使著作財產權重新起算'],answer:0,
   why:'依通常方式在作品原件署名，可以推定著作人身分。授權情況和保護期間仍要另外查證。',refs:['L13']
  },
  {
   question:'詩人準備出版詩集，想用筆名發表。這主要涉及哪項權利？',
   options:['公開上映權','姓名表示權','重製權'],answer:1,
   why:'著作人可以決定在作品上使用本名、別名，或不具名。出版前最好把署名方式談清楚。',refs:['L16']
  },
  {
   question:'一篇未發表的日記即將首次公開。作者原則上能依哪項著作人格權決定是否公開？',
   options:['公開發表權','公開傳輸權','散布權'],answer:0,
   why:'第一次把作品呈現給公眾，涉及公開發表權。若有授權或讓與等情況，還要看法律是否推定作者同意。',refs:['L15']
  },
  {
   question:'有人把漫畫對白改成相反意思。要判斷是否侵害禁止不當變更的權利，還要看什麼？',
   options:['有沒有更換出版社','有沒有換成彩色印刷','改動有沒有損害作者的名譽'],answer:2,
   why:'第 17 條關注的是歪曲、割裂或竄改等行為對作者名譽造成的損害。改作權與授權範圍仍要分開考慮。',refs:['L17']
  },
  {
   question:'小芸把小說的著作財產權全部讓給出版社。她的著作人格權會如何？',
   options:['一併移轉給出版社','仍專屬於小芸','由雙方各持有一半'],answer:1,
   why:'著作人格權專屬於作者，不能讓與或繼承。簽約時要把財產權和人格權分開看。',refs:['L21','L36']
  },
  {
   question:'作家過世後，有人打算惡意扭曲他的作品。人格權的保護會如何？',
   options:['過世後即無任何保護','由繼承人取得作者身分','原則上繼續保護，另有法定例外'],answer:2,
   why:'作者過世後仍有保護。依利用性質、程度及社會變動等情況，若可認為未違反作者意思，則不構成侵害。',refs:['L18','L21']
  },
  {
   question:'三人共同完成無法分開利用的劇本。要行使著作人格權，原則上須如何決定？',
   options:['由寫最多的人決定','取得全體著作人同意','由過半數著作人決定'],answer:1,
   why:'共同著作的人格權原則上須全體同意才能行使，無正當理由也不能拒絕同意。大家可在作者中選出代表。',refs:['L19']
  },
  {
   question:'兩名共同著作人未約定持分，且無法查明各自貢獻。法律如何推定？',
   options:['兩人持分相同','依年資比例分配','先署名的人取得全部'],answer:0,
   why:'先看約定，再看各人參與創作的程度。兩者都無法確定時，才推定持分均等。',refs:['L40']
  },
  {
   question:'阿玲受雇設計海報，契約明訂職務作品以公司為著作人。誰是著作人？',
   options:['固定是阿玲','固定是部門主管','依約由公司擔任'],answer:2,
   why:'職務著作有法定的預設規則，也容許雙方約定由雇用人擔任著作人。這一題已有明確約定。',refs:['L11']
  },
  {
   question:'小店委託自由接案者設計圖案，約定設計師是著作人，著作財產權歸小店。誰享有財產權？',
   options:['依約由小店享有','只能由設計師享有','印製商品的廠商享有'],answer:0,
   why:'出資聘請他人創作時，可以約定由哪一方享有著作財產權。本題的作者身分和財產權歸屬分屬兩方。',refs:['L12']
  },
  {
   question:'阿仁個人以本名創作並在生前發表小說。其著作財產權通常保護多久？',
   options:['自首次出版起 30 年','終身及過世後 50 年','自原稿完成起 50 年'],answer:1,
   why:'這類個人創作適用一般期間，終點算至屆滿那一年的年底。攝影和視聽著作等有不同規定。',refs:['L30','L35']
  },
  {
   question:'兩位以本名寫作的共同作者先後過世。一般共同小說的著作財產權期間以誰的死亡時間計算？',
   options:['先過世的作者','署名在前的作者','最後過世的作者'],answer:2,
   why:'共同著作以最後過世的著作人為準，保護至其死亡後 50 年屆滿的年底。',refs:['L31','L35']
  },
  {
   question:'公司是使用手冊的著作人，手冊完成隔年即公開發表。其著作財產權如何計算？',
   options:['自公開發表後算 50 年','自公司解散後算 50 年','自員工離職後算 50 年'],answer:0,
   why:'法人是著作人，且在完成後 50 年內已公開發表，便從公開發表計算，至 50 年屆滿的年底。',refs:['L33','L35']
  },
  {
   question:'攝影師拍攝一張作品，當年就公開發表。攝影著作的財產權通常保護到何時？',
   options:['攝影師過世後 50 年','首次售出後 50 年','公開發表後 50 年屆滿的年底'],answer:2,
   why:'攝影著作有專門的期間規定。題目裡照片當年就已公開發表，因此從公開發表計算。',refs:['L34','L35']
  },
  {
   question:'已知某部作品的著作財產權在 2032 年滿法定保護期間。終止日是哪一天？',
   options:['2032 年的創作紀念日','2032 年 12 月 31 日','2033 年 12 月 31 日'],answer:1,
   why:'第 30 至 34 條的保護期間統一算到屆滿年度的最後一天。這題已知屆滿年，直接找該年年底即可。',refs:['L35']
  },
  {
   question:'作者想把重製權讓給出版社，保留改作權。著作財產權可以這樣分開讓與嗎？',
   options:['可以，讓與範圍依雙方約定','只能一次讓出全部權利','只有共同著作才可以'],answer:0,
   why:'著作財產權可以全部或部分讓與。受讓人只取得約定範圍內的權利，約定不明的部分推定未讓與。',refs:['L36']
  }
 ]},
 {name:'授權與分享',items:[
  {
   question:'攝影師只授權咖啡店把照片印在紙本菜單。店家想拿同一張照片投放社群廣告，該怎麼做？',
   options:['沿用紙本授權，因為是同一家店','在廣告標出攝影師就能用','先向權利人取得社群廣告的授權'],answer:2,
   why:'這次約定的用途只有紙本菜單。社群廣告多了新的使用方式，別把它算進原授權。即使約定不明，法律也推定該部分未授權。',refs:['L37']
  },
  {
   question:'小葵想在書評裡引用已出版小說的段落。下列哪個做法最符合著作權法的引用規定？',
   options:['為了分析文筆，合理節錄必要段落並明示出處','標出書名和作者後，直接貼整章取代評論','只要書評免費，就能任意摘錄而省略出處'],answer:0,
   why:'先寫清楚自己要評論的觀點，再挑出說明觀點所需的段落。引用要有正當目的、確有必要、符合合理範圍，並明示出處。',refs:['L52','L64']
  },
  {
   question:'社團剪輯短片時用了別人的影片片段。只要少於 10 秒，就一定是合理使用嗎？',
   options:['是，只看秒數就能判斷','否，還要看目的、作品性質、使用的質與量、所占比例、市場影響等','是，只要影片沒有開啟營利'],answer:1,
   why:'法律沒有一律適用的「10 秒安全線」。短短幾秒也可能是全片精華，要連同使用目的、作品性質和是否影響原作市場等情況一起判斷。',refs:['L65']
  },
  {
   question:'出版社想把一部仍受保護的日文小說翻成繁體中文。就翻譯這個動作而言，應先確認哪項權利？',
   options:['改作權','公開展示權','出租權'],answer:0,
   why:'翻譯是把原作換成另一種語言重新表達，屬於改作。若還要印製、發行譯本，也要另行核對出版所需的權利。',refs:['L3','L28']
  },
  {
   question:'小安把別人的插畫放上公開網站，讓任何人隨時點開欣賞。除了複製圖檔，這種網路分享還會涉及哪項權利？',
   options:['公開演出權','公開傳輸權','出租權'],answer:1,
   why:'讓公眾自己選時間、地點上網看圖，是公開傳輸的典型情境。若取得的授權只有印刷用途，就要再確認能否公開上網。',refs:['L3','L26-1','L37']
  },
  {
   question:'阿嘉把攝影集掃描成數位檔，還沒上傳。掃描這一步主要涉及什麼權利？',
   options:['出租權','重製權','公開上映權'],answer:1,
   why:'把紙本內容複製成數位檔也是重製。即使檔案還在電腦裡，也要先看授權或法定例外。',refs:['L3','L22']
  },
  {
   question:'有聲書團隊想在售票活動上，為現場觀眾朗讀整篇散文。朗讀主要涉及哪項權利？',
   options:['公開口述權','改作權','公開展示權'],answer:0,
   why:'用言語向公眾傳達語文著作的內容，涉及公開口述。若另錄成音檔，還要再看重製的問題。',refs:['L3','L23']
  },
  {
   question:'影城要在放映廳用投影機向觀眾播放一部電影。需要核對哪項權利？',
   options:['公開展示權','公開口述權','公開上映權'],answer:2,
   why:'讓現場觀眾在同一時間透過設備看電影，屬於公開上映。家用影片的購買憑證不一定包含這項授權。',refs:['L3','L25']
  },
  {
   question:'樂團在售票演唱會上現場翻唱他人的歌。就現場演唱詞曲而言，該查哪一項？',
   options:['公開演出權','出租權','公開展示權'],answer:0,
   why:'現場向觀眾演唱音樂作品涉及公開演出。如果還打算錄影或上傳，另須核對相應權利。',refs:['L3','L26']
  },
  {
   question:'廣播電臺用無線電把節目中的音樂傳給公眾即時收聽。這屬於哪種利用？',
   options:['公開上映','公開播送','公開展示'],answer:1,
   why:'透過廣播系統把聲音傳給聽眾，屬於公開播送。網路隨選收聽的使用方式要另外看。',refs:['L3','L24']
  },
  {
   question:'影像公司取得照片的非專屬授權，想再授權合作廠商使用。原則上需要誰同意？',
   options:['公司的第一位客戶','照片裡的每一位觀眾','照片的著作財產權人'],answer:2,
   why:'非專屬授權不當然附帶再授權。先看原契約是否已有權利人同意再授權的條款。',refs:['L37']
  },
  {
   question:'作家把小說的繁體中文版在臺出版權專屬授權給甲社兩年。這兩年內，作家可自行在相同範圍行使權利嗎？',
   options:['原則上不可以','只要自己署名就可以','只要售價比甲社高就可以'],answer:0,
   why:'在專屬授權範圍內，連著作財產權人自己也不得行使該權利。要仔細對照語文、地區、期間和用途。',refs:['L37']
  },
  {
   question:'攝影師今年授權雜誌使用照片一年，隔月又把財產權讓給別人。原授權會怎樣？',
   options:['讓與當天立即失效','自動改成永久授權','原本的授權不因這次讓與受影響'],answer:2,
   why:'後來的權利移轉不會改掉原授權的效力。雜誌仍要依原本約定的用途和期間用圖。',refs:['L37']
  },
  {
   question:'兩人共有一部作品的著作財產權。想授權別人出版，原則上要取得誰的同意？',
   options:['持分較多的人','全體著作財產權人','第一位提出出版計畫的人'],answer:1,
   why:'共有財產權原則上須經全體同意才能行使，無正當理由不得拒絕。也可從共有人中選定代表。',refs:['L40-1']
  },
  {
   question:'作家以著作財產權人身分投稿雜誌，雙方沒有其他約定。雜誌推定取得什麼權利？',
   options:['刊載一次','可無限次重刊','所有外語版本的改作權'],answer:0,
   why:'一般投稿推定只授權刊載一次。若打算再收進特刊，須另外確認是否有利用依據。',refs:['L41']
  },
  {
   question:'某篇古文的著作財產權已經消滅。編輯準備重印時，哪一項判斷較妥當？',
   options:['新版翻譯的權利一定也已消滅','古文原則上可利用，新譯文與插圖要分別確認','只要是古書，所有版本都能直接掃描出版'],answer:1,
   why:'原作財產權消滅後，除法律另有規定外可自由利用。但現代人新作的翻譯、插畫可能仍有各自的權利，也要留意人格權保護。',refs:['L43','L6','L18']
  },
  {
   question:'老師要依學校授課的規定，把已發表的教材片段放上課程平台。針對觀看者，應採取哪項措施？',
   options:['讓知道網址的人都能看','只加上課程名稱浮水印','以合理技術措施限制該校修課學生觀看'],answer:2,
   why:'依第 46 條第 2 項線上授課，須防止沒有學籍或未修課的人接收。也要符合授課所需的範圍，並留意權利人利益及出處。',refs:['L46','L44','L64']
  },
  {
   question:'依法設立的教育機構符合第 46 條之 1 的非營利教育利用，且不適用第 46 條第 2 項。還要做什麼？',
   options:['通知著作財產權人並支付適當使用報酬','只要在課程封面寫上「教育用」','只需通知學生，完全不用付費'],answer:0,
   why:'非營利教育利用也有通知和付費規定。本題已排除學校限制修課者接收的例外，還要記得明示出處。',refs:['L46-1','L64']
  },
  {
   question:'出版商依第 47 條編製依法應審定的教科書，收錄已發表的作品。除了註明出處，還須做什麼？',
   options:['把教科書免費送給作者就好','通知著作財產權人並支付使用報酬','把著作財產權登記給學校'],answer:1,
   why:'教科書利用條款有特定適用範圍，並要求通知及付費。一般市售參考書不能只憑「教學用」就套用。',refs:['L47','L64']
  },
  {
   question:'讀者為個人研究，依第 48 條第 1 項第 1 款向公共圖書館申請複印一篇館藏期刊文章。該款准許怎麼提供？',
   options:['每人一份可下載的 PDF','不限份數的紙本','每人一份紙本'],answer:2,
   why:'該款允許依研究需求提供期刊單篇，每人限一份，並排除提供數位重製物。其他數位服務須另查依據。',refs:['L48']
  },
  {
   question:'博物館想依保存館藏的規定重製老錄影帶。除了格式難以讀取且有保存必要，還要確認什麼？',
   options:['無法從市場以合理管道取得','錄影帶的封面是否精美','是否已有三位觀眾提出申請'],answer:0,
   why:'依第 48 條第 1 項第 2 款保存館藏，要同時考慮遺失、毀損或讀取風險，以及能否從市場合理取得。',refs:['L48']
  },
  {
   question:'記者拍攝街頭活動時，現場表演入鏡。依時事報導規定，哪一種用法最符合該條件？',
   options:['把整場影片另作付費演出專輯','在報導必要範圍內使用現場拍到的片段','把片段改成無關的商品廣告'],answer:1,
   why:'第 49 條針對報導過程中接觸的作品，利用限於報導所需，且應明示出處。其他用途要另查依據。',refs:['L49','L64']
  },
  {
   question:'小毅想依個人或家庭重製的規定使用已出版的書。下列哪種最符合條件？',
   options:['用自家掃描器少量複製供自己非營利研讀','複製全書放上公開下載站','大量影印後賣給同學'],answer:0,
   why:'要一起考量使用目的、設備和合理範圍。家庭自用的規定沒有涵蓋把檔案公開提供下載。',refs:['L51','L65']
  },
  {
   question:'作者私下寄來尚未公開的小說草稿。書評人可以直接依第 52 條節錄嗎？',
   options:['可以，只要加上作者姓名','可以，只要少於一頁','不能直接適用，這條要求作品已公開發表'],answer:2,
   why:'第 52 條的引用對象限定已公開發表的作品。收到私人草稿後，應先確認作者是否同意公開與引用。',refs:['L52','L15']
  },
  {
   question:'非營利團體要把已出版的書轉成點字版。依第 53 條，這批點字書應供誰使用？',
   options:['所有購買會員資格的人','專供視覺障礙等感知著作有困難的障礙者','只限原出版社員工'],answer:1,
   why:'這項規定為特定障礙者取得作品而設。製作單位、使用對象及後續提供的範圍都有條件。',refs:['L53']
  },
  {
   question:'學校依第 54 條要重製已發表的內容作為考試題目。該條明文排除哪一種材料？',
   options:['已公開發表的試題','已公開發表的詩作','已公開發表的散文'],answer:0,
   why:'考試用的重製規定有一項例外，原來就是試題的內容不能直接援用這一條。仍可另查該試題是否受保護或已獲授權。',refs:['L54','L9']
  },
  {
   question:'社區想依第 55 條在非營利活動演唱已發表歌曲。除了不向聽眾直接或間接收費，還要注意什麼？',
   options:['演出只能在白天進行','表演者須全是本地居民','不得向表演人支付報酬'],answer:2,
   why:'非營利目的、觀眾免付費與表演人不收報酬都要符合。演出也要明示出處，錄影上網則須另查依據。',refs:['L55','L64']
  },
  {
   question:'小喬買下一幅畫的原件，想在店內展出。就第 57 條而言，哪項說法正確？',
   options:['買下原件就能任意印製商品','原件所有人可公開展示這幅畫','買下原件就取得作者身分'],answer:1,
   why:'原件所有人可以公開展示該幅畫。把圖案印在商品上販售涉及重製，須另外確認權利。',refs:['L57','L22']
  },
  {
   question:'公園長期展示一座雕塑。以下哪個做法被第 58 條明文排除在戶外藝術利用的例外之外？',
   options:['以雕塑方式重製這座雕塑','為個人遊記拍攝公園全景','把雕塑畫進自己的寫生簿'],answer:0,
   why:'第 58 條明列四種排除情形，其中包括用雕塑方式再製雕塑物。即使原件長期放在戶外，也不能只憑這一條複製雕像。',refs:['L58']
  },
  {
   question:'小凱在臺灣買到正版紙本漫畫，讀完想轉賣。哪個做法符合第 59 條之 1？',
   options:['把全書掃描成電子檔出售','多印十本一起賣','把自己買到的那一本賣給別人'],answer:2,
   why:'在我國管轄區域內取得合法重製物所有權，可以轉讓手中那一份。掃描或加印會另外涉及重製權。',refs:['L59-1','L22']
  }
 ]}
]

const quizCount85=5
// 洗牌後取前五題，剩下的依序供換題使用，避免抽回已換掉的題目。
function quizRound85(bank,random=Math.random){
 const pool=bank.slice()
 for(let i=0;i<pool.length-1;i++){
  const j=i+Math.floor(random()*(pool.length-i))
  ;[pool[i],pool[j]]=[pool[j],pool[i]]
 }
 return {items:pool.slice(0,quizCount85),reserve:pool.slice(quizCount85),index:0,picks:[]}
}
function quizSwap85({items,reserve,index,picks,original}){
 if(original||index>=items.length||picks.length!==index||!reserve.length)return false
 items[index]=reserve.shift()
 return true
}
function quizCorrect85({items,picks}){
 return picks.filter((choice,i)=>choice===items[i].answer).length
}
function quizRetry85(state){
 const items=state.items.filter((q,i)=>q.answer!==state.picks[i])
 return {items,index:0,picks:[],original:state.original||state}
}
function quizScore85(state){
 return 20*quizCorrect85(state.original||state)
}

;(()=>{
 const route='#/quiz',nav=$('#quiz85')
 const title=document.title.replace(/^(關於工具|官方法源清單)｜/,'')
 const page=document.createElement('section')
 page.id='quizPage85'
 page.hidden=true
 page.setAttribute('role','main')
 page.setAttribute('aria-labelledby','quizHeading85')
 main.after(page)
 const book='<svg viewBox="0 0 32 26" aria-hidden="true"><path d="M16 5Q9 1 2 3v19q7-2 14 2 7-4 14-2V3q-7-2-14 2v19"/></svg>'
 const paw=`<svg viewBox="0 0 56 56" aria-hidden="true" fill="currentColor">
  <ellipse cx="12" cy="23" rx="5" ry="7.4" transform="rotate(-26 12 23)"/><ellipse cx="22.5" cy="14" rx="5" ry="7.5" transform="rotate(-9 22.5 14)"/>
  <ellipse cx="35" cy="14.5" rx="5" ry="7.5" transform="rotate(12 35 14.5)"/><ellipse cx="45" cy="24" rx="5" ry="7" transform="rotate(26 45 24)"/>
  <path d="M28 24c-6 0-15 11-15 17 0 7 6 8 11 6q4-2 8 0c6 2 11 0 11-6 0-7-9-17-15-17Z"/>
 </svg>`
 page.innerHTML=`<div class="quizWrap">
  <div class="quizIntro"><h2 id="quizHeading85" tabindex="-1">著作權小測驗</h2>
   <p><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3c5 0 7-12 12-12h3m-3-3 3 3-3 3"/></svg>每組 ${quizSets85[0].items.length} 題，隨機抽 ${quizCount85} 題</p>
   <svg class="quizPencil" aria-hidden="true" viewBox="0 0 216 94">
    <g transform="translate(12 78) rotate(-27)" stroke="#ae5819" stroke-width="1.3" stroke-linejoin="round">
     <path fill="#ffe4b2" d="M0 0 29-10h117v20H29Z"/><path fill="#2b3e52" stroke="#2b3e52" d="m0 0 11-3.6v7.2Z"/>
     <path fill="#ffb436" d="M29-10h102v20H29Q37 4 29 3Q36-1 29-4Q36-7 29-10"/>
     <path fill="#ffe488" stroke="none" d="M32-9h99v5H32Z"/><path fill="#f39227" stroke="none" d="M33 4h98v5H31Z"/>
     <path fill="#fc9179" d="M136-10h14q11 1 10 10t-10 10h-14Z"/><rect x="128" y="-11" width="12" height="22" rx="2" fill="#ffe4a1"/>
    </g>
    <path d="m30 39-9-13M45 34l-2-12M19 52 6 46" stroke="#f89823" stroke-width="5" stroke-linecap="round"/>
    <path d="m166 67 30-36c10-12 23 0 14 10l-30 36c-15 17-34 0-21-15l27-32c6-7 15 0 8 8l-23 28" stroke="#94a7b3" stroke-width="4" stroke-linecap="round" fill="none"/>
   </svg>
  </div>
  <div class="quizLayout">
   <div class="quizTopics" role="group" aria-label="選擇測驗主題">${quizSets85.map((s,i)=>`<button data-set="${i}">${book}${s.name}</button>`).join('')}</div>
   <div class="quizCard"></div>
   <aside class="quizScore" aria-label="貓掌集章卡">
    <div class="quizTally" role="status" aria-atomic="true"></div>
    <div class="quizStamps" aria-hidden="true"></div>
    <div class="quizCat" aria-hidden="true"></div>
   </aside>
  </div>
  <p class="quizNote">題目皆為虛構情境，解析由編輯依臺灣法規與智慧局函釋整理，僅供學習參考。</p>
 </div>`
 const card=page.querySelector('.quizCard')
 // 切換主題保留本頁進度。錯題練習不改原卷的得分和印章。
 const rounds=quizSets85.map(s=>quizRound85(s.items))
 let topic=0
 function scorePanel(state,answered){
  const {items,picks,original,index}=state
  const source=original||state,correct=quizCorrect85(source)
  const total=quizScore85(state)
  const hit=answered&&picks[index]===items[index].answer
  let mood='ready'
  if(total===100)mood='perfect'
  else if(answered)mood=hit?'happy':'think'
  else if(!items[index])mood=quizCorrect85(state)?'happy':'think'
  const score=page.querySelector('.quizScore')
  score.dataset.mood=mood
  score.querySelector('.quizTally').innerHTML=`<div>${original?'初次得分':items[index]?'目前得分':'本輪得分'}</div><strong>${total}</strong> 分`
  score.querySelector('.quizStamps').innerHTML=source.items.map((_,i)=>`<span class="${i<correct?'ink':''} ${hit&&!original&&i===correct-1?'fresh':''}">${i<correct?paw:''}</span>`).join('')
 }
 function explanation(q){
  return `<p>${q.why}</p><div class="quizRefs">${q.refs.map(k=>`<button data-reader84="${k}">${esc(by84[k].source)} ›</button>`).join('')}</div>`
 }
 function summary({items,picks,original:review}){
  const wrong=items.filter((q,i)=>q.answer!==picks[i])
  card.innerHTML=`<div class="quizResult"><span>${review?'錯題練習':quizSets85[topic].name}完成</span>
   <h3 tabindex="-1">${wrong.length?'答對':'全部答對！'} ${items.length-wrong.length} / ${items.length} 題</h3>
   <div class="quizActions">${wrong.length?`<button class="quizPrimary" data-retry>重練錯題（${wrong.length}）</button>`:''}
   <button data-restart class="${wrong.length?'':'quizPrimary'}">再抽 ${quizCount85} 題</button>${review?'<button data-original>回看原成績</button>':''}<button data-set="${1-topic}">${quizSets85[1-topic].name} →</button></div></div>
   <h4>逐題回顧</h4>${items.map((q,i)=>`<details><summary><b class="${picks[i]===q.answer?'right':'wrong'}">${picks[i]===q.answer?'答對':'答錯'}</b> ${q.question}</summary>
    ${picks[i]!==q.answer?`<p>你的答案　${q.options[picks[i]]}</p>`:''}
    <strong>正解　${q.options[q.answer]}</strong>${explanation(q)}</details>`).join('')}`
 }
 function draw(){
  for(const b of page.querySelectorAll('.quizTopics button'))b.setAttribute('aria-pressed',Number(b.dataset.set)===topic)
  const state=rounds[topic],{items,index,picks,original:review}=state
  const q=items[index],pick=picks[index],done=pick!==undefined
  scorePanel(state,done)
  if(!q)summary(state)
  else card.innerHTML=`<div class="quizTrack"><strong>${review?'錯題練習 · ':''}第 ${index+1} / ${items.length} 題</strong>
    ${!review&&!done?`<button type="button" data-swap ${state.reserve.length?'':'disabled'} title="${state.reserve.length?'換成同主題的另一題，不扣分':'本輪沒有其他題目可換'}">
     <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 4v6h-6M3 20v-6h6M4 9a8.5 8.5 0 0 1 14-3l3 4M3 14l3 4a8.5 8.5 0 0 0 14-3"/></svg>
     ${state.reserve.length?'換一題':'已換完'}</button>`:''}
    <div aria-hidden="true">${items.map((item,i)=>`<i class="${i===index?'current':''} ${i>=picks.length?'':picks[i]===item.answer?'right':'wrong'}"></i>`).join('')}</div></div>
   <h3 tabindex="-1">${q.question}</h3>
   <div class="quizOptions">${q.options.map((option,i)=>{
    const label=!done?'':i===q.answer?'正解':i===pick?'你的答案':''
    return `<button data-option="${i}" ${done?'disabled':''} class="${label?i===q.answer?'right':'wrong':''}"><b>${'ABC'[i]}</b><span>${option}${label?`<small>${label}</small>`:''}</span></button>`
   }).join('')}</div>
   ${done?`<div class="quizFeedback"><h4 tabindex="-1" class="${pick===q.answer?'right':'wrong'}">${pick===q.answer?(review?'答對了！':quizScore85(state)===100?'滿分！集滿五枚貓掌！':'答對了！＋20 分'):`正解是 ${'ABC'[q.answer]}　${q.options[q.answer]}`}</h4>
    ${explanation(q)}</div><div class="quizActions"><button class="quizPrimary" data-next>${index+1===items.length?'查看成績':'下一題'}　→</button></div>`:''}`
  const focus=card.querySelector('.quizFeedback h4')||card.querySelector('h3')
  focus.focus({preventScroll:true})
  if(q&&done){
   const feedback=card.querySelector('.quizFeedback')
   const next=card.querySelector('[data-next]')
   const panel=page.querySelector('.quizScore')
   const sticky=getComputedStyle(panel).position==='sticky'&&matchMedia('(max-width:830px)').matches
   const visibleHeight=page.clientHeight-(sticky?panel.offsetHeight:0)
   if(next.getBoundingClientRect().bottom-feedback.getBoundingClientRect().top>visibleHeight-32)
    feedback.scrollIntoView({block:'start'})
   else{
    next.scrollIntoView({block:'nearest'})
    // 避免自動捲動剛好切過主題選單或標題。
    const tabs=page.querySelector('.quizTopics').getBoundingClientRect()
    const top=sticky?panel.getBoundingClientRect().bottom:page.getBoundingClientRect().top
    if(tabs.bottom>top&&tabs.top<top)page.scrollTop+=tabs.bottom-top
    if(!sticky&&page.scrollTop>0&&tabs.top>top)page.scrollTop+=tabs.top-top-8
   }
  }
  else{
   page.scrollTop=0
   if(page.clientHeight<570&&card.getBoundingClientRect().bottom>page.getBoundingClientRect().bottom)
    page.scrollTop=page.querySelector('.quizLayout').getBoundingClientRect().top-page.getBoundingClientRect().top-6
  }
 }
 page.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.hasAttribute('data-reader84')){
   const frame=$('#reader84 iframe')
   frame.addEventListener('load',()=>{
    const exit=frame.contentDocument.getElementById('exit84')
    if(exit)exit.textContent='← 回小測驗'
   },{once:true})
   return
  }
  const state=rounds[topic],{index,picks}=state
  if(b.hasAttribute('data-set'))topic=Number(b.dataset.set)
  else if(b.hasAttribute('data-swap')){
   if(!quizSwap85(state))return
  }
  else if(b.hasAttribute('data-option')&&picks.length===index)picks.push(Number(b.dataset.option))
  else if(b.hasAttribute('data-next')&&picks.length>index)state.index++
  else if(b.hasAttribute('data-restart'))rounds[topic]=quizRound85(quizSets85[topic].items)
  else if(b.hasAttribute('data-retry'))rounds[topic]=quizRetry85(state)
  else if(b.hasAttribute('data-original'))rounds[topic]=state.original
  else return
  draw()
 }
 function sync(){
  const active=location.hash===route
  if(active!==page.hidden)return
  page.hidden=!active
  document.body.classList.toggle('quiz85',active)
  nav.classList.toggle('on',active)
  if(active){
   document.title='著作權小測驗｜'+title
   nav.setAttribute('aria-current','page')
   draw()
  }else{
   if($('#reader84').open)$('#reader84').close()
   nav.removeAttribute('aria-current')
   if(document.title.startsWith('著作權小測驗｜'))document.title=title
  }
 }
 nav.onclick=()=>{if(page.hidden)location.hash=route;else page.scrollTop=0}
 // 既有查詢、文件、清單入口使用 History API，不會觸發 hashchange。
 for(const id of ['qa','read','samples'])$('#'+id).addEventListener('click',()=>{
  if(page.hidden)return
  history.pushState(null,'','#/search')
  sync()
 },true)
 $('#catalog85').addEventListener('click',sync)
 addEventListener('hashchange',sync,true)
 const style=document.createElement('style')
 style.textContent=`
 body.quiz85{display:flex;flex-direction:column;height:100dvh;overflow:hidden}
 .quiz85>header{flex:none}
 .quiz85>main{display:none}
 .quiz85 :is(#qa,#read).on{border-color:transparent;color:inherit}
 #quizPage85{--navy:#142f4b;--rust:#af4909;--tab:#175578;--paper:#fffaf0;--orange:#ee8425;--rule:#dcccb5;
  flex:1;overflow:auto;min-height:0;color:var(--navy)}
 .quizWrap{width:92%;margin:auto;padding:clamp(18px,3.6vh,44px) 0 calc(22px + env(safe-area-inset-bottom))}
 .quizIntro,.quizIntro p,.quizTrack,.quizRefs,.quizActions,.quizTopics,.quizStamps{display:flex;align-items:center;gap:10px}
 .quizIntro{gap:clamp(22px,3.6vw,56px);position:relative;margin-bottom:clamp(24px,4vh,40px)}
 #quizPage85 :is(h2,h3,h4,p){margin:0}
 #quizPage85 :is(h2,h3,h4){line-height:1.5;outline:none;text-wrap:pretty}
 #quizPage85 h2{font-size:clamp(26px,2.25vw,30px);font-weight:850;position:relative;letter-spacing:.01em}
 #quizPage85 h2:after{content:"";position:absolute;top:98%;left:7%;width:76%;height:10px;background:#f69a2c;clip-path:polygon(0 88%,22% 28%,63% 2%,58% 35%,86% 27%,100% 60%,90% 70%,48% 72%,53% 45%,24% 65%)}
 .quizIntro p{font-size:clamp(16px,1.3vw,17px);font-weight:700;position:relative;isolation:isolate}
 .quizIntro p:before{content:"";position:absolute;left:calc(clamp(22px,3.6vw,56px)/-2);height:95%;border-left:1px solid #dcaa68}
 .quizIntro p:after{content:"";position:absolute;inset:-6px -22px;z-index:-1;transform:rotate(-1deg);background:linear-gradient(90deg,transparent,#ffe5b5 20%,#ffe5b5 90%,transparent);clip-path:polygon(0 14%,100% 0,96% 28%,100% 80%,92% 96%,2% 95%,5% 74%)}
 .quizIntro p svg,.quizTopics svg{width:1.42em;height:1.42em;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round;flex:none}
 .quizIntro p svg{color:#d5670a}
 .quizPencil{position:absolute;width:clamp(102px,13vw,180px);right:2%;top:50%;transform:translateY(-48%)}
 .quizLayout{display:grid;grid-template-areas:"tabs ." "paper score";grid-template-columns:minmax(0,7fr) minmax(0,3fr);column-gap:clamp(14px,1.6vw,25px);align-items:start}
 #quizPage85 button{min-height:44px;line-height:1.5;border-radius:10px;font-weight:650}
 #quizPage85 button:focus-visible{outline:3px solid #276ba2;outline-offset:2px}
 .quizTopics{grid-area:tabs;gap:8px;padding:0 6px;align-self:end}
 #quizPage85 .quizTopics button{display:flex;justify-content:center;align-items:center;gap:12px;position:relative;isolation:isolate;width:46%;font-size:clamp(18px,1.55vw,20px);height:clamp(50px,6.6vh,67px);background:transparent;padding:0}
 .quizTopics button:before{content:"";position:absolute;inset:0 0 -3px;transform:perspective(100px) rotateX(4deg);transform-origin:bottom;border-radius:18px 18px 0 0;background:linear-gradient(#fdf3df,#f3e3ca);border:1px solid #dcb987;z-index:-1}
 #quizPage85 .quizTopics [aria-pressed=true]{color:white}
 .quizTopics [aria-pressed=true]:before{background:linear-gradient(155deg,#246686,#103f62);border-color:#215b79}
 .quizTopics [aria-pressed=false]:hover:before{background:#fbe3b6}
 .quizCard,.quizScore{position:relative;min-width:0;border-radius:22px;box-shadow:0 6px 16px #843f0912,0 2px 4px #81461419}
 .quizCard{grid-area:paper;align-self:stretch;background:linear-gradient(110deg,#fff,#fffdf9);border:1px solid #b4bfc3;outline:1px solid #b2c3cd;outline-offset:-7px;padding:clamp(26px,2.5vw,40px) clamp(23px,2.5vw,40px) clamp(26px,3vw,42px) clamp(40px,4vw,64px)}
 .quizCard:before{content:"";position:absolute;left:-16px;top:26px;bottom:21px;width:44px;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 58'%3E%3Ccircle cx='31' cy='30' r='7' fill='%2386969f'/%3E%3Cpath d='M15 37C-7 30 14 15 31 30' stroke='%23476277' stroke-width='9' fill='none' stroke-linecap='round'/%3E%3Cpath d='M15 36C-5 30 14 15 31 29' stroke='%2397b2c4' stroke-width='5' fill='none' stroke-linecap='round'/%3E%3Cpath d='M6 30Q8 20 24 24' stroke='%23eff8ff' stroke-width='2' fill='none'/%3E%3C/svg%3E") center top/100% 58px repeat-y;background-repeat:round}
 .quizCard:after{content:"";position:absolute;right:5%;top:-3px;width:27px;height:35px;background:linear-gradient(90deg,#da7416,#ffb344 18%,#ff9719 85%,#cf6b14);clip-path:polygon(0 0,100% 0,100% 100%,50% 75%,0 100%)}
 .quizTrack{justify-content:space-between;color:var(--rust);font-size:clamp(17px,1.4vw,18px);padding-right:5%}
 .quizTrack>div{display:flex;gap:6px;width:45%;margin-left:auto}
 .quizTrack [data-swap]{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;margin:-5px 0;padding:0 13px;font-size:16px;color:var(--tab);background:#edf6ff;border:1px solid #b1cce1}
 .quizTrack [data-swap] svg{width:1.15em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
 .quizTrack [data-swap]:enabled:hover{background:#dbeeff;border-color:#6999bc}
 .quizTrack [data-swap]:disabled{color:#586876;background:#f1f4f6;border-color:#d7e3ed;cursor:default}
 .quizTrack i{height:9px;border-radius:10px;flex:1;background:#d7e3ed}
 .quizTrack :is(.right,.wrong,.current){background:var(--orange)}
 .quizCard .right{color:#176447;--tone:#278060;--tint:#effaf4}
 .quizCard .wrong{color:#99401e;--tone:#bc582c;--tint:#fff4ec}
 #quizPage85 h3{font-weight:800;font-size:clamp(20px,1.7vw,22px);margin:clamp(14px,2vh,24px) 0 clamp(20px,3vh,32px);text-wrap:pretty}
 .quizOptions{display:grid;gap:clamp(12px,1.8vh,20px)}
 #quizPage85 .quizOptions button{display:flex;align-items:center;gap:16px;padding:13px 18px;min-height:clamp(64px,8.1vh,86px);text-align:left;font-weight:650;font-size:clamp(17px,1.4vw,18px);border:1px solid var(--tone,var(--rule));background:var(--tint,linear-gradient(105deg,#fffaf1,#fffdf7));border-radius:14px;box-shadow:0 2px 1px #8464390a}
 .quizOptions b{display:grid;place-items:center;flex:none;border-radius:8px;width:1.95em;height:1.95em;background:linear-gradient(#245c81,#123d5d);color:white;line-height:1;font-size:.96em}
 .quizOptions :is(.right,.wrong) b{background:var(--tone)}
 .quizOptions small{display:inline-block;margin-left:8px;color:inherit;font-weight:750}
 .quizOptions button:disabled{cursor:default;opacity:1;-webkit-text-fill-color:currentColor}
 .quizOptions button:disabled:not(.right,.wrong){color:#52687c}
 @media(hover:hover){
  #quizPage85 .quizOptions button:enabled:hover{border-color:#d48431;background:#fff2d5;color:var(--navy)}
  #quizPage85 .quizPrimary:hover{background:#113e5c}
 }
 .quizScore{grid-area:score;border:1px solid #f2c286;outline:2px dashed #ea9e4e;outline-offset:-11px;text-align:center;background:radial-gradient(ellipse at center,#fffdfa,#fff3d8);padding:22px 6% 7px;position:sticky;top:14px;overflow:hidden}
 .quizTally{font-size:clamp(22px,2vw,27px);font-weight:800;line-height:1.18}
 .quizTally>div{position:relative;isolation:isolate;margin:0 auto 1px;width:84%;padding:.32em 0 .5em;font-size:clamp(18px,1.55vw,20px);font-weight:800}
 .quizTally>div:before,.quizTally>div:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#f49b35,#ffce79 34%,#ffca72 70%,#f59e3d);clip-path:polygon(6% 19%,25% 6%,50% 0,75% 6%,94% 19%,90% 96%,75% 85%,50% 80%,25% 85%,10% 96%)}
 .quizTally>div:after{z-index:-2;inset:24% -6% -7%;background:#ef8e23;clip-path:polygon(0 20%,17% 3%,83% 3%,100% 20%,96% 55%,100% 100%,84% 90%,18% 90%,0 100%,4% 55%)}
 .quizTally strong{font-size:clamp(50px,4.8vw,64px);font-weight:850;font-variant-numeric:tabular-nums;line-height:1.04}
 .quizStamps{justify-content:center;gap:4%;margin:12px 0 0}
 .quizStamps span{width:15%;aspect-ratio:1;border-radius:50%;border:2px dashed #8094a3}
 .quizStamps .ink{border:3px solid currentColor;color:#e45822;outline:1px solid;outline-offset:-5px;transform:rotate(-14deg);background:#fff1da}
 .quizStamps .ink:nth-child(even){transform:rotate(12deg)}
 .quizStamps svg{display:block;width:100%;height:100%}
 @keyframes paw85{from{opacity:.2;scale:1.65}65%{opacity:1;scale:.85}to{scale:1}}
 @media(prefers-reduced-motion:no-preference){.quizStamps .fresh{animation:paw85 .32s ease-out}}
 .quizCat{width:100%;aspect-ratio:1;background:url(quiz-cat85.png) 0 0/200% 200% no-repeat;margin:auto;max-width:clamp(220px,32vh,314px)}
 [data-mood=happy] .quizCat{background-position:100% 0}
 [data-mood=think] .quizCat{background-position:0 100%}
 [data-mood=perfect] .quizCat{background-position:100% 100%}
 .quizFeedback{scroll-margin:16px;margin-top:20px;padding:16px 18px 8px;background:#fff5de;border-radius:13px;font-size:clamp(16px,1.25vw,17px)}
 #quizPage85 h4{font-size:18px;margin-bottom:6px}
 .quizRefs,.quizActions{flex-wrap:wrap}
 .quizRefs{gap:0 16px;margin-top:4px}
 .quizRefs button{font-size:15px;padding:4px 0;color:#285c8e;text-decoration:underline;text-underline-offset:4px}
 .quizActions{justify-content:flex-end;margin-top:18px}
 .quizActions button{border:1px solid #acc4d9;padding:10px 18px;scroll-margin:16px}
 #quizPage85 .quizPrimary{background:var(--tab);color:white}
 .quizResult{text-align:center;padding-bottom:24px}
 .quizResult .quizActions{justify-content:center}
 #quizPage85 .quizResult h3{font-size:clamp(24px,4vw,28px);margin:4px 0;color:#1f527e}
 .quizCard details{border:1px solid var(--rule);padding:12px clamp(10px,2vw,16px);background:var(--paper)}
 .quizCard summary{cursor:pointer;font-weight:650;color:var(--navy)}
 .quizCard summary b{background:var(--tint);border-radius:6px;padding:3px 6px;margin-right:4px;font-size:14px}
 .quizCard details[open] summary{margin-bottom:12px}
 .quizCard details strong{display:block;margin:6px 0}
 #quizPage85 .quizNote{font-size:14px;color:#516173;margin-top:16px;text-align:center;text-wrap:balance}
 @media(min-width:831px){
  #quizPage85{scrollbar-gutter:stable both-edges}
  .quizCard>h3{letter-spacing:.02em}
  .quizWrap{width:var(--desktopWidth85)}
 }
 @media(max-width:830px){
  .quizLayout{grid-template-areas:"score" "tabs" "paper";grid-template-columns:minmax(0,1fr)}
  .quizScore{display:flex;align-items:center;justify-content:space-evenly;gap:10px;padding:6px 12px;margin-bottom:12px;border-radius:14px;outline-offset:-6px;outline-width:1px;z-index:2;top:0}
  .quizTally{font-size:18px;white-space:nowrap;min-width:80px}
  .quizTally strong{font-size:30px}
  .quizTally>div{width:100%;font-size:14px;margin:0;padding:0}
  .quizTally>div:before,.quizTally>div:after{display:none}
  .quizStamps{flex:1;max-width:240px;gap:4%;margin:0}
  .quizStamps span{width:16.5%}
  .quizStamps .ink{border-width:2px;outline:0}
  .quizCat{width:clamp(58px,17vw,90px);margin:0}
  .quizTopics{padding-inline:2px;gap:4px}
  #quizPage85 .quizTopics button{width:50%;font-size:clamp(15px,3vw,19px);gap:6px;height:46px}
  .quizTopics svg{width:1.1em}
  .quizCard{border-radius:15px;padding:21px 16px 24px 26px;outline-offset:-5px}
  .quizCard:before{width:27px;left:-10px;background-size:100% 40px}
  .quizCard:after{width:19px;height:23px}
  .quizTrack>div{width:34%;gap:3px}
  .quizTrack i{height:6px}
  .quizTrack{font-size:15px;padding-right:7%;gap:8px}
  .quizTrack strong{white-space:nowrap}
  .quizTrack [data-swap]{font-size:14px;gap:4px;padding:0 8px;margin-block:-9px}
  #quizPage85{scroll-padding-top:112px}
  .quizFeedback{scroll-margin-top:8px}
  .quizIntro{margin-bottom:16px}
  .quizIntro p{font-size:15px}
  .quizIntro p:before{display:none}
  .quizPencil{width:83px}
  #quizPage85 .quizOptions button{padding:10px;min-height:54px;gap:10px;font-size:16px}
  #quizPage85 h3{margin:10px 0 16px;font-size:19px}
 }
 @media(max-width:600px){
  .quizIntro{flex-direction:column;align-items:flex-start;gap:10px;margin-bottom:12px}
  .quizIntro p:after{inset:-2px -10px}
  .quizIntro p{font-size:14px;gap:6px}
  .quizFeedback{padding:12px 12px 6px}
  .quizActions button{width:100%}
  .quizScore{gap:6px}
  .quizTrack>div{width:30%}
 }
 @media(max-height:540px){#quizPage85{scroll-padding-top:0}.quizScore{position:relative;top:0}}
 `
 document.head.append(style)
 sync()
})()
