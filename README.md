# Aegisgo (區域安全地圖) 🛡️

Aegisgo 是一個社區驅動的安全平台，旨在為旅行者和當地居民提供即時的安全資訊、風險警報與緊急救援協助。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19-blue.svg)
![Vite](https://img.shields.io/badge/Vite-6-purple.svg)

## 🚀 快速開始 (Quick Start)

### 方式 A：在瀏覽器直接運行 (推薦)
點擊下方按鈕，直接在 GitHub Codespaces 中啟動開發環境：

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://github.com/codespaces/new?repo=che34998/area-safety-map)

*(進入後，終端機會自動執行 `npm install` 與 `npm run dev`，您只需在彈出的視窗點擊「Open in Browser」即可)*

### 方式 B：一鍵部署到雲端 (全端部署)
如果您想擁有完整的後端與資料庫功能，請部署到 Railway：

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/deploy?repo=https://github.com/che34998/area-safety-map)

### 方式 C：部署到 GitHub Pages (靜態展示)
如果您只想展示前端介面，可以按照以下步驟操作：

1.  在 GitHub 倉庫設定中開啟 **Actions**。
2.  前往 **Settings** -> **Pages**。
3.  在 **Build and deployment** -> **Source** 選擇 **GitHub Actions**。
4.  每次推送程式碼到 `main` 分支時，網站會自動更新。

> **注意**：GitHub Pages 僅支援靜態檔案，因此地圖上的「即時回報」功能將無法儲存新資料。

---

## ✨ 核心功能

- **📍 即時安全地圖**：互動式地圖，根據社群回報顯示安全等級（低、中、高風險）。
- **⚠️ 鄰近區域警報**：進入高風險區域時自動發送通知。
- **💬 社群動態**：回報事故、分享更新，並與他人討論安全疑慮。
- **🆘 安全助手**：快速撥打緊急服務電話（警察、救護車）並分享即時位置。
- **📱 行動優先設計**：針對行動裝置優化，提供流暢且類似原生 App 的體驗。

## 🚀 技術棧

- **前端**: React 19, Tailwind CSS, Framer Motion (motion/react)
- **地圖**: Leaflet, React-Leaflet
- **後端**: Express.js
- **資料庫**: SQLite (better-sqlite3)
- **圖標**: Lucide React

## 🛠️ 本地開發指南

### 前置條件

- [Node.js](https://nodejs.org/) (v18 或更高版本)
- npm 或 yarn

### 安裝步驟

1. **複製專案**:
   ```bash
   git clone https://github.com/che34998/area-safety-map.git
   cd area-safety-map
   ```

2. **安裝依賴**:
   ```bash
   npm install
   ```

3. **設定環境變數**:
   根據 `.env.example` 建立 `.env` 檔案：
   ```bash
   cp .env.example .env
   ```
   *注意：`GEMINI_API_KEY` 對於核心功能是可選的，但如果您計畫整合 AI 分析功能則需要此金鑰。*

4. **啟動開發伺服器**:
   ```bash
   npm run dev
   ```

5. **建構生產版本**:
   ```bash
   npm run build
   npm start
   ```

## 🤝 貢獻指南

歡迎任何形式的貢獻！請隨時提交 Pull Request。

1. Fork 本專案
2. 建立您的功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交您的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟一個 Pull Request

## 📄 授權條款

本專案採用 MIT 授權條款 - 詳見 [LICENSE](LICENSE) 檔案。

---
由 ❤️ 打造，為了更安全的社群。
