<p align="center">
  <a href="https://www.chefchef.app">
    <img src="assets/logo.png" alt="ChefChef Logo" width="200" />
  </a>
</p>

<h1 align="center">ChefChef — 把 YouTube 料理影片變成免手持食譜</h1>

<p align="center">
  <strong>AI 料理助手</strong> · 語音控制 · 即時 AI 問答 · 即時翻譯
</p>

<p align="center">
  <a href="https://www.chefchef.app">網站</a> ·
  <a href="https://apps.apple.com/us/app/chefchef-ai-cooking-assistant/id6754978898">App Store</a> ·
  <a href="https://play.google.com/store/apps/details?id=com.chefchef.mobile">Google Play</a>
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React_Native-Expo_54-blue?logo=expo" alt="Expo 54" />
  <img src="https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?logo=supabase" alt="Supabase" />
  <img src="https://img.shields.io/badge/支援語言-5-orange" alt="5 種語言" />
  <img src="https://img.shields.io/badge/食譜-2000%2B-red" alt="2000+ 食譜" />
</p>

---

## 問題

你在 YouTube 上找到一個超棒的料理影片，開始跟著做。然後：

- 🔁 **不斷暫停** — 手濕濕的，每 30 秒就要點一次螢幕
- 🤷 **在影片中迷路** — 「等等，剛剛醬油放多少？」
- 🌍 **語言障礙** — 超讚的食譜，但是日文的看不懂

YouTube 是為了**看**而設計的，不是為了**做菜**。

## 解決方案

**ChefChef** 是一個 AI 料理助手，能把任何 YouTube 料理影片變成互動式、免手持的料理體驗。

貼上 YouTube 連結 → 取得結構化步驟 → 用語音控制邊做菜。

<p align="center">
  <img src="assets/ChefChef-AI-cooking-assistant-turn-youtube-to-recipe2-stop-rewinding.png" alt="不用再倒帶 - AI 把 YouTube 變成逐步食譜" width="180" />
  <img src="assets/ChefChef-AI-cooking-assistant-turn-youtube-to-recipe3-recipe-voice-QA.png" alt="語音問答 - 做菜中隨時發問" width="180" />
  <img src="assets/ChefChef-AI-cooking-assistant-turn-youtube-to-recipe4-recipe-translation.png" alt="翻譯 - 外語影片變成你的語言" width="180" />
  <img src="assets/ChefChef-AI-cooking-assistant-turn-youtube-to-recipe5-youtube-creators.png" alt="YouTube 創作者 - 熱門料理頻道" width="180" />
</p>

<p align="center">
  <img src="assets/demo.gif" alt="ChefChef 示範 - 把 YouTube 料理影片變成免手持食譜" width="300" />
</p>

## 主要功能

### 🎬 影片 → 結構化食譜步驟

AI 分析影片並擷取精確的食材、份量、料理步驟和時間標記 — 全部與原始影片同步。不用再倒帶了。

### 🎙️ 語音控制 & AI 問答

免手持做菜。說**「下一步」**就能前進，做菜中途也能問問題：

> *「可以用油代替奶油嗎？」*
> *「怎麼判斷洋蔥炒好了沒？」*

ChefChef 知道你在哪一步，給你符合上下文的回答 — 就像有個廚師站在你旁邊。

### 🌍 即時翻譯（5 種語言）

探索來自日本、韓國、中國、英語系 YouTube 創作者的食譜 — 全部翻譯成你的語言。

| 語言 | 狀態 |
|------|------|
| 🇺🇸 英文 | ✅ 支援 |
| 🇯🇵 日文 | ✅ 支援 |
| 🇰🇷 韓文 | ✅ 支援 |
| 🇹🇼 繁體中文 | ✅ 支援 |
| 🇨🇳 簡體中文 | ✅ 支援 |

### 📱 行動優先體驗

行動 App 專為廚房使用而優化：

- **語音優先導航** — 手髒了也不用碰螢幕
- **步驟自動跟隨** — 邊做菜食譜自動前進
- **離線支援** — 食譜快取，廚房隨時可用
- **智慧提醒** — 整合 iOS 提醒事項做餐點規劃

## 使用方式

```
1. 找到食譜        →  在 ChefChef 搜尋或貼上任何 YouTube 料理網址
2. AI 擷取步驟     →  食材、步驟、時間 — 全部自動結構化
3. 免手持做菜      →  語音控制、問問題、翻譯 — 全部即時
```

## 技術架構

| 層級 | 技術 |
|------|------|
| **網頁** | Next.js 15, React 19, TypeScript, Tailwind CSS |
| **行動** | React Native (Expo SDK 54) |
| **後端** | Supabase (PostgreSQL + Auth) |
| **AI / LLM** | Qwen (Alibaba)、DeepSeek、GLM-4 (智譜 AI)、Moonshot (Kimi)、OpenAI GPT、Claude (Anthropic)、Gemini、Mistral |
| **語音 & NLP** | Azure AI Speech、OpenAI Whisper、Google Cloud Speech-to-Text |
| **部署** | Vercel（網頁）、EAS Build（行動） |
| **i18n** | 5 種語言，完整在地化 UI + 內容 |

## 架構圖

ChefChef 是一個共享商業邏輯的跨平台應用程式：

```
┌──────────────────────────────────────────────────┐
│                    客戶端                          │
│                                                   │
│   ┌─────────────┐          ┌──────────────────┐  │
│   │   網頁 App  │          │   行動 App       │  │
│   │  (Next.js)  │          │ (React Native)   │  │
│   │  chefchef.  │          │  iOS / Android   │  │
│   │    app      │          │                  │  │
│   └──────┬──────┘          └────────┬─────────┘  │
│          │                          │             │
│          └──────────┬───────────────┘             │
│                     │                             │
│            ┌────────▼────────┐                    │
│            │   共用模組      │                    │
│            │  (@shared/)     │                    │
│            └────────┬────────┘                    │
└─────────────────────┼────────────────────────────┘
                      │
         ┌────────────▼────────────┐
         │      Supabase           │
         │  PostgreSQL + Auth      │
         └────────────┬────────────┘
                      │
         ┌────────────▼────────────┐
         │   AI 編排引擎            │
         │                         │
         │  ┌───────────────────┐  │
         │  │  LLM 路由器       │  │
         │  │  (多模型供應商)    │  │
         │  └────────┬──────────┘  │
         │           │             │
         │  ┌────────▼──────────┐  │
         │  │ Qwen · DeepSeek   │  │
         │  │ GLM-4 · Moonshot  │  │
         │  │ GPT · Claude      │  │
         │  │ Gemini · Mistral  │  │
         │  └────────┬──────────┘  │
         │           │             │
         │  ┌────────▼──────────┐  │
         │  │  語音引擎          │  │
         │  │  Azure · Whisper  │  │
         │  │  Cloud STT        │  │
         │  └───────────────────┘  │
         └─────────────────────────┘
```

## 開源範圍

本 repo 包含 ChefChef 的 **UI 元件和在地化檔案**。AI 引擎、後端服務和核心基礎設施為專有技術。

## 貢獻

歡迎貢獻！詳情請見 [CONTRIBUTING.md](CONTRIBUTING.md)。

特別歡迎的貢獻：

- 🌍 **翻譯** — 幫助我們支援更多語言
- 🎨 **UI 改善** — 提升無障礙性、設計微調
- 🐛 **回報 Bug** — 發現問題請告訴我們
- 📖 **文件** — 幫助他人理解程式碼

## 連結

| 資源 | 網址 |
|------|------|
| 🌐 網站 | [www.chefchef.app](https://www.chefchef.app) |
| 📱 iOS App | [App Store](https://apps.apple.com/us/app/chefchef-ai-cooking-assistant/id6754978898) |
| 🤖 Android App | [Google Play](https://play.google.com/store/apps/details?id=com.chefchef.mobile) |
| 🐛 回報 Bug | [GitHub Issues](https://github.com/KYCgrayson/chefchef-app/issues) |

## 授權

本專案採用 [MIT 授權](LICENSE)。

---

<p align="center">
  <strong>YouTube 是用來看的。ChefChef 是用來做菜的。</strong>
</p>

<p align="center">
  <a href="https://www.chefchef.app">免費試用 ChefChef →</a>
</p>
