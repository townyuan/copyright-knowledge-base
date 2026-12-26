# AI 著作權知識庫 V0.7

[開啟網站](https://ai-copyright.townyuan.tw/) · [完整文件](https://ai-copyright.townyuan.tw/#/documents/L) · [公開問答](https://ai-copyright.townyuan.tw/#/ai)

公開查詢使用靜態文件快照與瀏覽器本機運算。官方原文連結供核對修法和生效日。摘要及問答只供研究。網站不提供私人合約上傳、雲端筆記或歷史對話保存功能。

## 前端

- `index.html` 提供桌機雙欄與手機介面。`documents.js` 是著作權法、智慧局指引和函釋的快照。
- `app.js` 沿用 V0.5.8 搜尋評分，管理查詢、閱讀、法條關聯與結果比較。`assistant.js` 管理本機預覽、送出確認及引用。
- `sw.js` 僅快取公開檔案。首次載入語意搜尋需連線下載模型。模型變更時同步更新分詞器、向量以及快取版本。
- GitHub Actions 依指定版本下載 ONNX Runtime Web 1.17.3、Xenova/bge-small-zh-v1.5 的量化模型，合併兩份向量並驗證 SHA-256。模型、執行環境與向量均由網站本身提供。部署失敗時檢視 Actions，修正或還原到已驗證的提交後重新發布。
- 驗收時以 Playwright Chromium 執行 `python verify-search.py`，比對原始 400 個問題的三種搜尋結果。測試不呼叫付費或 AI 服務。

## 公開問答

Cloudflare 代理將 ai-copyright.townyuan.tw/api/* 導向 Worker，GitHub Pages 僅提供前端。worker.mjs 必須另行部署。保留 AI 繫結，將 DB 綁定專用 D1，TURNSTILE_SECRET 存在加密變數。前端只使用公開 site key。驗證限指定主機與 copyright_ask。沒有登入流程。

每日台灣時間上午 8 點重置，任一瀏覽器或網路位址（IPv6 前 64 位元）每日最多十次，滾動 60 秒三次。匿名限制可能影響共用網路，無法跨裝置準確識別個人。專用 Cookie 有效兩天。D1 僅保存時間、雜湊識別碼和計量，不記錄問題或回答。後續通過驗證的請求會清理前天及更早的紀錄。

每日預算 8,000 Neurons 僅計本站，不包含帳戶其他服務。每次依輸入位元組、模板緩衝及最多 600 輸出 token 保守預留，再以模型回報結算。驗證失敗不扣次。開始推論後遇到失敗可能保留用量。若更換模型或單價調整，需重新檢查上限。

使用 Node 22 以上及 Python 3 執行 `node --test worker.test.mjs`，以本機 SQLite 和模擬外部服務測試，不耗線上額度。

## 資源

[官方法規](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0070017) · [BGE](https://huggingface.co/BAAI/bge-small-zh-v1.5) · [ONNX 版本](https://huggingface.co/Xenova/bge-small-zh-v1.5) · [ONNX Runtime](https://github.com/microsoft/onnxruntime) · [Workers AI 額度](https://developers.cloudflare.com/workers-ai/platform/pricing/)

## 管理儀表板 V0.7.4

[管理入口](https://ai-copyright.townyuan.tw/api/admin) 限本人使用，同時最多核准 3 個瀏覽器設定檔。每台可查看統計、開關 AI、核准、續期及撤銷其他裝置。僅使用個人裝置。瀏覽器透過 HttpOnly Cookie 辨識，伺服器在每次管理操作核驗授權。

### 直接驗證

開啟管理入口，填入裝置名稱與 Google Authenticator 目前的 6 位數驗證碼，按「驗證並登入」。可在其他裝置仍有授權時使用，兩種方式合計最多 3 台。直接登入不消耗備用碼。已用過的動態碼不能重複使用。

### 已授權裝置配對

1. 在手機或新電腦開啟同一入口，按「取得一次性配對碼」，保留畫面。
2. 在已授權的瀏覽器進入「裝置管理」，輸入裝置名稱及配對碼，核對後按「確認核准」。只核准你自己持有的裝置。配對碼限用一次，5 分鐘有效。
3. 回到新裝置，保持頁面在前景，約 5 秒自動載入。若已滿 3 台，先撤銷不再使用的裝置。
4. 每台有效 30 天。最後 7 天在儀表板顯示提醒，按「延長 30 天」從操作當下重算。撤銷後伺服器立即拒絕後續管理操作，已開啟的頁面在切回或定期驗證時更新。遺失裝置要立即撤銷。清除 Cookie 後需重新驗證或配對。

### 預先設定授權復原

在仍有有效授權時，以自己的瀏覽器開啟[授權復原](https://ai-copyright.townyuan.tw/api/admin#recovery)。選「設定 Google Authenticator」，在手機 App 掃描 QR Code 或以時間型手動金鑰新增帳項。在 10 分鐘內輸入當前 6 位動態碼並確認，將 10 組一次性備用碼保存在手機以外的安全位置。請勿傳送 QR Code、金鑰、動態碼或備用碼給他人。未驗證完成前不能自助復原。

當所有裝置皆到期或撤銷後，開啟相同入口，以未重複使用的動態碼或未使用的備用復原碼擇一驗證，新裝置取得 30 天管理權限。若仍有有效裝置，可直接用驗證器或配對，備用復原碼僅在所有授權失效後使用。動態碼每 30 秒更新，可接受相鄰一個時段。請開啟手機自動校時。驗證嘗試依類型分開限制，15 分鐘內最多 8 次。

更換手機或備用碼不足時，從已授權的管理頁重新設定。需目前的動態碼或一組備用碼。若選備用碼，開始重設即消耗一組。新驗證器確認後舊的驗證器與備用碼全部失效。請至少留一組備用碼供重設。

Worker 需要原有 SESSIONS KV 繫結，分開存放 AES-GCM 包裝金鑰與 D1 加密資料。D1 僅保留備用碼摘要。請勿移除該繫結、開啟請求內容記錄或將任何實際憑證寫入儲存庫。QR Code 在瀏覽器內產生。

### 未設定或遺失所有復原憑證時的後台復原

在本人新瀏覽器的管理入口展開「尚未設定或遺失所有復原方式」。在 Cloudflare D1 資料庫 copyright-public-quota 主控台，將下行占位文字換成自己當前瀏覽器的 64 位十六進位識別碼，執行後重新整理。只在沒有有效裝置時使用。請勿使用他人提供的識別碼。

```sql
INSERT OR REPLACE INTO devices10(id,fingerprint,name,expires)
SELECT lower(hex(randomblob(16))),'YOUR_BROWSER_FINGERPRINT','復原裝置',(unixepoch()+2592000)*1000
WHERE NOT EXISTS (SELECT 1 FROM devices10 WHERE expires>unixepoch()*1000);
```

緊急撤銷全部裝置可在同一資料庫執行 `DELETE FROM devices10;` 後重新復原。原有 owner9 授權已由 Worker 自動移轉至 devices10。

統計每兩分鐘在畫面可見且未操作表單時更新，警示用量為本站 5,000、7,000、8,000 Neurons。近 7／30 天含今日。每次通過驗證的提問會將前天以前的記錄轉為每日總數，並清理超過 30 天的彙總。暫停設定持續生效至手動恢復。個人計次與預算僅在通過驗證並成功預留時扣除。
