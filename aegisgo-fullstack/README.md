# AegisGo - 個人安全地圖應用程式

AegisGo 是一款基於社群回報與即時數據的安全地圖應用程式。本專案採用 Cloudflare 全家桶（Pages, Functions, D1）構建，具備高性能、低延遲且易於部署的特性。

## 🚀 特色功能
- **即時安全地圖**：使用 Leaflet 展示周邊安全狀況。
- **風險等級標示**：透過不同顏色的圓圈與標記區分風險等級。
- **地點搜尋**：整合 Nominatim API，支援全球地點搜尋。
- **高風險警示**：當使用者靠近高風險區域時，自動彈出警告。
- **全棧架構**：前端 React (Vite)，後端 Cloudflare Functions，資料庫 Cloudflare D1。

## 🛠️ 技術棧
- **前端**: React, Vite, Tailwind CSS, Leaflet, Framer Motion, Lucide Icons
- **後端**: Cloudflare Pages Functions (Edge Runtime)
- **資料庫**: Cloudflare D1 (SQLite on Edge)
- **部署**: Cloudflare Pages

## 📦 快速開始

### 1. 複製專案
```bash
git clone https://github.com/your-username/aegisgo.git
cd aegisgo
```

### 2. 安裝依賴
```bash
npm install
```

### 3. 本地開發
```bash
# 啟動本地開發伺服器（包含 D1 模擬）
npm run pages:dev
```

### 4. 資料庫設定
在 Cloudflare 控制台建立 D1 資料庫後，更新 `wrangler.toml` 中的 `database_id`。
執行以下指令初始化遠端資料庫：
```bash
npx wrangler d1 execute aegisgo-db --remote --file=./schema.sql
```

### 5. 部署
```bash
npm run deploy
```

## 📄 授權
本專案採用 [MIT License](LICENSE) 授權。

---
Made with ❤️ by AegisGo Team
