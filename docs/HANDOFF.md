# 唯一現行交接｜AI 著作權知識庫

## 版本基準

- [正式網站](https://ai-copyright.townyuan.tw/)為 V0.8.5，35 份法源、398 筆導讀。
- 已核對的 [main 提交](https://github.com/townyuan/copyright-knowledge-base/commit/b083b223867e6136bf42880a22e1f05e28e76408) 為 `b083b223867e`，最近變更為測驗頁尾。開工時重新比較遠端、工作樹、成功部署及公開資源版號。
- 現有關鍵字、條號、分類、篩選、導讀、測驗及離線更新功能。語意搜尋、混合搜尋及 AI 問答目前停用。後端狀態未由前端確認。

## 接手位置

|工作|先看|
|---|---|
|首頁與版面|index.html、about85.js|
|搜尋、閱讀、導讀|app.js、documents.js|
|法源目錄、補充資料及逐條正文|sources85.js、catalog85.js、regulations85.js|
|測驗與離線更新|quiz85.js、sw.js|
|回歸範圍|source-catalog.test.cjs，測試定義本身不代表已通過|

## 下一步

1. 先讀[規則](../AGENTS.md)，確認只有本環境編輯。唯讀列出未保存變更與版本差異。
2. 對照[決策](DECISIONS.md)和[進度](PROGRESS.md)，優先排查[待辦](TODO.md)中的內容、引用及可用性問題。
3. 仍需複核法源版本、專業審稿及真機換版。未獲核准不得改寫法律資料、啟用停用功能或改動發布流程。
4. 如需發布，先依[發布規範](DEPLOYMENT.md)確認範圍與回復點。只更新本文的現況，歷次結果另記進度。
