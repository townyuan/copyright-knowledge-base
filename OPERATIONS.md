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

## 管理儀表板

[管理入口](https://ai-copyright.townyuan.tw/api/admin) 由 Worker 直接提供。只有核准的瀏覽器能讀取統計與切換問答。授權同時限一個瀏覽器設定檔，有效期最長 30 天。請使用私人裝置。不要把 Cloudflare 權限分享給其他人。撤銷後需重新授權。

更換瀏覽器或到期後，開啟管理入口並展開識別碼。在 Cloudflare 的 D1 資料庫 copyright-public-quota 主控台，將下行的占位文字換成自己當前瀏覽器畫面上的 64 位十六進位識別碼，執行後重新整理管理入口。此動作會取代先前授權。若 Cookie 曾建立一段時間，先清除該站 __Host-cpadmin Cookie 再重開管理頁。絕對不要核准別人提供的識別碼。

```sql
INSERT OR REPLACE INTO owner9(slot,fingerprint,expires) VALUES(1,'YOUR_BROWSER_FINGERPRINT',(unixepoch()+2592000)*1000);
```

若裝置遺失，可在同一個主控台執行 `DELETE FROM owner9 WHERE slot=1;` 撤銷管理權。儀表板不會顯示問題、回答或網路位址。

每兩分鐘在畫面可見時更新，警示用量為本站 5,000、7,000、8,000 Neurons，在管理頁內顯示。近 7／30 天含今日。每次通過驗證的提問會將前天以前的記錄轉為每日總數，並清理超過 30 天的彙總。暫停設定持續生效至手動恢復。個人計次與預算僅在通過驗證並成功預留時扣除。
