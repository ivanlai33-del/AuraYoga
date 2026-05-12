# 瑜伽老師專屬管理介面 (Admin Dashboard) 功能盤點與執行計畫

本文件整理了目前 `AuraYoga-main` 專案中針對「瑜伽老師」已建立的功能，並透過 Gap Analysis (缺口分析) 擬定實作「LINE 深度 CRM」的下一步任務。

## 1. 🟢 目前已完成的功能 (現有狀態盤點)
目前的 `AdminDashboard.tsx` 已經具備極為豐富的桌機版 (Desktop) 管理能力：

*   **📅 課程與排程 (Rituals / Schedule)**：可新增、編輯常態課程與時間表。
*   **✅ 點名系統 (Presence)**：可查看特定課程的預約名單，並手動標記學生「已到 (Checked-in)」。
*   **👥 基礎學生名冊 (Lineage / Students)**：條列式呈現所有註冊學員的基本資料。
*   **🛍️ 嚴選商城管理 (Boutique & Curations)**：商品上架、下架、庫存管理，以及訂單狀態追蹤。
*   **🎨 個人品牌設定 (Atelier / Content CMS)**：
    *   管理首頁大圖、自我介紹 (About)、社群連結。
    *   **AI 形象照 (Portrait Lab)**：一鍵生成專業形象照。
    *   **AI 品牌人設 (Persona AI)**：輸入關鍵字，全站文案自動切換風格。
*   **💎 老師訂閱與推薦 (Ascension)**：老師自己的 SaaS 訂閱狀態，以及推薦專屬推廣連結與推薦人數統計。
*   **📊 數據洞察 (Insights/Billing)**：基本的營收與最受歡迎的課程數據。

---

## 2. 🔴 尚需補足的功能 (LINE 深度 CRM 缺口)
為了達成「讓老師直接用 LINE 管理學員、提升黏著度」的大方向，目前系統嚴重缺乏以下機制：

### 缺口 A：缺乏主動的「自動化推播」引擎
目前系統只會「被動」記錄預約，老師無法透過系統自動聯絡學生。
*   **需補足**：與 LINE Messaging API 串接，建立**觸發器 (Triggers)**：
    1.  預約成功時 -> 自動發送 LINE 確認信。
    2.  課前 24 小時 -> 自動發送 LINE 上課提醒 (防止 No-Show)。

### 缺口 B：缺乏「行動版 (Mobile)」快速打卡介面
`AdminDashboard.tsx` 介面複雜，適合用電腦操作。但老師在上課前通常只有手機。
*   **需補足**：開發一個 **Teacher LIFF App**。當老師打開 LINE，點擊「老師後台」，出現的是一個極度簡化的手機版介面：
    1.  大字體顯示「下一堂課：10:00 空中瑜伽」。
    2.  一鍵「全部點名」按鈕。
    3.  一鍵「取消課程並通知學員」按鈕。

### 缺口 C：缺乏深度的「學員標籤與篩選器」
目前的學生名單無法進行行銷操作。
*   **需補足**：
    1.  **系統自動標籤**：自動計算並標註 `新客`、`超過 30 天未到`、`高價值 VIP`。
    2.  **廣播功能 (Broadcast)**：老師在後台勾選「超過 30 天未到的學員」，輸入關心文字，一鍵透過 LINE 發送專屬私訊。

---

## 3. 🚀 接下來的執行任務清單 (Next Steps)

以下是建議依序執行的工程任務：

### 階段一：架構整備與 LINE Bot 串接 (Backend & Infrastructure)
- [ ] **任務 1.1**：在 Supabase (或 Firebase) 建立 Cloud Functions，作為接收與發送 LINE API 的中繼站。
- [ ] **任務 1.2**：申請並設定 LINE Official Account 的 Messaging API Channel (非 Login Channel)，並綁定 Webhook。
- [ ] **任務 1.3**：在資料庫 (users) 中確保有儲存學員正確的 `line_userId` 以供推播。

### 階段二：自動化通知實作 (Automated Notifications)
- [ ] **任務 2.1**：開發「預約成功」的 LINE Flex Message 樣板 (包含日期、時間、地點)。
- [ ] **任務 2.2**：實作排程任務 (CRON Job)，每天自動掃描未來 24 小時的課程，發送課前提醒給相關學員。

### 階段三：老師行動版管家介面 (Teacher LIFF)
- [ ] **任務 3.1**：新增一個 React Route (例如 `/teacher-mobile`)，專為手機瀏覽設計。
- [ ] **任務 3.2**：實作極簡版的「今日課表」與「快速點名」UI。
- [ ] **任務 3.3**：將此 URL 設定為老師專屬的 LINE 圖文選單 (Rich Menu) 捷徑。

### 階段四：CRM 標籤與廣播功能 (Advanced CRM)
- [ ] **任務 4.1**：修改 `AdminDashboard.tsx` 的學生列表，新增「標籤欄位」與「篩選器」。
- [ ] **任務 4.2**：實作「群發訊息 (Multicast)」功能介面，允許老師發送推播給特定標籤的學生。
