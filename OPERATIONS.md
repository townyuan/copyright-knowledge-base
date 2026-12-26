# AI 著作權知識庫 V0.7

[開啟網站](https://ai-copyright.townyuan.tw/) · [完整文件](https://ai-copyright.townyuan.tw/#/documents/L) · [問答預覽](https://ai-copyright.townyuan.tw/#/ai)

公開查詢使用靜態文件快照與瀏覽器本機運算。官方原文連結供核對修法和生效日。摘要及問答只供研究。網站不提供私人合約上傳、雲端筆記或歷史對話保存功能。

## 前端

- `index.html` 提供桌機雙欄與手機介面。`documents.js` 是著作權法、智慧局指引和函釋的快照。
- `app.js` 沿用 V0.5.8 搜尋評分，管理查詢、閱讀、法條關聯與結果比較。`assistant.js` 管理本機預覽、送出確認及引用。
- `sw.js` 僅快取公開檔案。首次載入語意搜尋需連線下載模型。模型變更時同步更新分詞器、向量以及快取版本。
- GitHub Actions 依指定版本下載 ONNX Runtime Web 1.17.3、Xenova/bge-small-zh-v1.5 的量化模型，合併兩份向量並驗證 SHA-256。模型、執行環境與向量均由網站本身提供。部署失敗時檢視 Actions，修正或還原到已驗證的提交後重新發布。
- 驗收時以 Playwright Chromium 執行 `python verify-search.py`，比對原始 400 個問題的三種搜尋結果。測試不呼叫付費或 AI 服務。

## 私人問答

Google 登入暫未啟用。使用者可以預覽送出內容，無法呼叫模型。正式站使用 Cloudflare 代理，路徑 `/api/*` 由獨立 Worker 處理。GitHub Pages 不會執行 Worker。

`worker.mjs` 是去識別化的部署範本。正式部署須設定伺服器端允許帳號，不得將個人存取碼、金鑰或工作階段上傳。Worker 使用 AI 和 SESSIONS 兩個繫結。後者是專用 KV，用戶端 ID 設定鍵名為 `oauth-client-id`。只有完成 Google 網頁應用程式設定並核准登入來源後才可啟用。未設定時一律拒絕問答。登入使用 Google 身分權杖檢查、30 天安全 Cookie 與伺服器端工作階段。KV 有最終一致性延遲，速率限制以單一執行個體為單位。

執行 `node --test worker.test.mjs` 可用本機模擬登入檢查、拒絕、登出及速率限制。此測試沒有連線 Google 或 Workers AI。正式登入與問答須另以核准帳號驗收。程式不將問答寫入 KV。不要送出個人資料或機密內容。

## 資源

[官方法規](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0070017) · [BGE](https://huggingface.co/BAAI/bge-small-zh-v1.5) · [ONNX 版本](https://huggingface.co/Xenova/bge-small-zh-v1.5) · [ONNX Runtime](https://github.com/microsoft/onnxruntime) · [Workers AI 額度](https://developers.cloudflare.com/workers-ai/platform/pricing/)
