<p align="center">
  <a href="https://www.chefchef.app">
    <img src="assets/logo.png" alt="ChefChef Logo" width="200" />
  </a>
</p>

<h1 align="center">ChefChef — 将 YouTube 烹饪视频转化为免手持食谱</h1>

<p align="center">
  <strong>AI 烹饪助手</strong> · 语音控制 · 实时 AI 问答 · 即时翻译
</p>

<p align="center">
  <a href="https://www.chefchef.app">网站</a> ·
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
  <img src="https://img.shields.io/badge/支持语言-5-orange" alt="5 种语言" />
  <img src="https://img.shields.io/badge/食谱-2000%2B-red" alt="2000+ 食谱" />
</p>

---

## 问题

你在 YouTube 上找到一个超棒的烹饪视频，开始跟着做。然后：

- 🔁 **不断暂停** — 手是湿的，每 30 秒就要点一次屏幕
- 🤷 **在视频中迷路** — "等等，刚才酱油放了多少？"
- 🌍 **语言障碍** — 超赞的食谱，但是日语的看不懂

YouTube 是为了**看**而设计的，不是为了**做菜**。

## 解决方案

**ChefChef** 是一个 AI 烹饪助手，能把任何 YouTube 烹饪视频变成互动式、免手持的烹饪体验。

粘贴 YouTube 链接 → 获取结构化步骤 → 用语音控制边做菜。

<p align="center">
  <img src="assets/ChefChef-AI-cooking-assistant-turn-youtube-to-recipe2-stop-rewinding.png" alt="不用再倒带 - AI 把 YouTube 变成逐步食谱" width="220" />
  <img src="assets/ChefChef-AI-cooking-assistant-turn-youtube-to-recipe3-recipe-voice-QA.png" alt="语音问答 - 做菜中随时提问" width="220" />
  <img src="assets/ChefChef-AI-cooking-assistant-turn-youtube-to-recipe4-recipe-translation.png" alt="翻译 - 外语视频变成你的语言" width="220" />
  <img src="assets/ChefChef-AI-cooking-assistant-turn-youtube-to-recipe5-youtube-creators.png" alt="YouTube 创作者 - 热门烹饪频道" width="220" />
</p>

<p align="center">
  <img src="assets/demo.gif" alt="ChefChef 演示 - 将 YouTube 烹饪视频转化为免手持食谱" width="300" />
</p>

## 主要功能

### 🎬 视频 → 结构化食谱步骤

AI 分析视频并提取精确的食材、用量、烹饪步骤和时间标记 — 全部与原始视频同步。不用再倒带了。

### 🎙️ 语音控制 & AI 问答

免手持做菜。说**"下一步"**就能前进，做菜过程中也能提问：

> *"可以用油代替黄油吗？"*
> *"怎么判断洋葱炒好了没？"*

ChefChef 知道你在哪一步，给你符合上下文的回答 — 就像有个厨师站在你旁边。

### 🌍 即时翻译（5 种语言）

发现来自日本、韩国、中国、英语系 YouTube 创作者的食谱 — 全部翻译成你的语言。

| 语言 | 状态 |
|------|------|
| 🇺🇸 英文 | ✅ 支持 |
| 🇯🇵 日文 | ✅ 支持 |
| 🇰🇷 韩文 | ✅ 支持 |
| 🇹🇼 繁体中文 | ✅ 支持 |
| 🇨🇳 简体中文 | ✅ 支持 |

### 📱 移动优先体验

移动 App 专为厨房使用而优化：

- **语音优先导航** — 手脏了也不用碰屏幕
- **步骤自动跟随** — 边做菜食谱自动前进
- **离线支持** — 食谱缓存，厨房随时可用
- **智能提醒** — 集成 iOS 提醒事项做餐点规划

## 使用方式

```
1. 找到食谱        →  在 ChefChef 搜索或粘贴任何 YouTube 烹饪网址
2. AI 提取步骤     →  食材、步骤、时间 — 全部自动结构化
3. 免手持做菜      →  语音控制、提问、翻译 — 全部实时
```

## 技术栈

| 层级 | 技术 |
|------|------|
| **网页** | Next.js 15, React 19, TypeScript, Tailwind CSS |
| **移动** | React Native (Expo SDK 54) |
| **后端** | Supabase (PostgreSQL + Auth) |
| **AI / LLM** | Qwen (Alibaba)、DeepSeek、GLM-4 (智谱 AI)、Moonshot (Kimi)、OpenAI GPT、Claude (Anthropic)、Gemini、Mistral |
| **语音 & NLP** | Azure AI Speech、OpenAI Whisper、Google Cloud Speech-to-Text |
| **部署** | Vercel（网页）、EAS Build（移动） |
| **i18n** | 5 种语言，完整本地化 UI + 内容 |

## 架构

ChefChef 是一个共享业务逻辑的跨平台应用程序：

```
┌──────────────────────────────────────────────────┐
│                    客户端                          │
│                                                   │
│   ┌─────────────┐          ┌──────────────────┐  │
│   │   网页 App  │          │   移动 App       │  │
│   │  (Next.js)  │          │ (React Native)   │  │
│   │  chefchef.  │          │  iOS / Android   │  │
│   │    app      │          │                  │  │
│   └──────┬──────┘          └────────┬─────────┘  │
│          │                          │             │
│          └──────────┬───────────────┘             │
│                     │                             │
│            ┌────────▼────────┐                    │
│            │   共享模块      │                    │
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
         │   AI 编排引擎            │
         │                         │
         │  ┌───────────────────┐  │
         │  │  LLM 路由器       │  │
         │  │  (多模型供应商)    │  │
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
         │  │  语音引擎          │  │
         │  │  Azure · Whisper  │  │
         │  │  Cloud STT        │  │
         │  └───────────────────┘  │
         └─────────────────────────┘
```

## 开源范围

本仓库包含 ChefChef 的 **UI 组件和本地化文件**。AI 引擎、后端服务和核心基础设施为专有技术。

## 贡献

欢迎贡献！详情请见 [CONTRIBUTING.md](CONTRIBUTING.md)。

特别欢迎的贡献：

- 🌍 **翻译** — 帮助我们支持更多语言
- 🎨 **UI 改进** — 提升无障碍性、设计微调
- 🐛 **报告 Bug** — 发现问题请告诉我们
- 📖 **文档** — 帮助他人理解代码

## 链接

| 资源 | 网址 |
|------|------|
| 🌐 网站 | [www.chefchef.app](https://www.chefchef.app) |
| 📱 iOS App | [App Store](https://apps.apple.com/us/app/chefchef-ai-cooking-assistant/id6754978898) |
| 🤖 Android App | [Google Play](https://play.google.com/store/apps/details?id=com.chefchef.mobile) |
| 🐛 报告 Bug | [GitHub Issues](https://github.com/KYCgrayson/chefchef-app/issues) |

## 许可证

本项目采用 [MIT 许可证](LICENSE)。

---

<p align="center">
  <strong>YouTube 是用来看的。ChefChef 是用来做菜的。</strong>
</p>

<p align="center">
  <a href="https://www.chefchef.app">免费试用 ChefChef →</a>
</p>
