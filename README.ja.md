<p align="center">
  <a href="https://www.chefchef.app">
    <img src="assets/logo.png" alt="ChefChef ロゴ" width="200" />
  </a>
</p>

<h1 align="center">ChefChef — YouTube料理動画をハンズフリーレシピに変換</h1>

<p align="center">
  <strong>AI クッキングエージェント</strong> · 音声操作 · リアルタイムAI Q&A · 即時翻訳
</p>

<p align="center">
  <a href="https://www.chefchef.app">ウェブサイト</a> ·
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
  <img src="https://img.shields.io/badge/対応言語-5-orange" alt="5言語対応" />
  <img src="https://img.shields.io/badge/レシピ-2000%2B-red" alt="2000以上のレシピ" />
</p>

---

## 課題

YouTubeで素晴らしい料理動画を見つけました。料理を始めます。すると：

- 🔁 **何度も一時停止** — 手が濡れているのに、30秒ごとに画面をタップ
- 🤷 **動画で迷子に** — 「えっと、醤油はどれくらいだっけ？」
- 🌍 **言語の壁** — 美味しそうなレシピなのに、韓国語でわからない

YouTubeは**観る**ために作られています。**料理する**ためではありません。

## ソリューション

**ChefChef**は、YouTube料理動画をインタラクティブなハンズフリー料理体験に変換するAIクッキングエージェントです。

YouTubeリンクを貼り付け → 構造化されたステップを取得 → 音声で操作しながら料理。

<p align="center">
  <img src="assets/ChefChef-AI-cooking-assistant-turn-youtube-to-recipe2-stop-rewinding.png" alt="もう巻き戻し不要 - AIがYouTubeをステップごとのレシピに" width="220" />
  <img src="assets/ChefChef-AI-cooking-assistant-turn-youtube-to-recipe3-recipe-voice-QA.png" alt="音声Q&A - 料理中に何でも質問" width="220" />
  <img src="assets/ChefChef-AI-cooking-assistant-turn-youtube-to-recipe4-recipe-translation.png" alt="翻訳 - 外国語の動画もあなたの言語で" width="220" />
  <img src="assets/ChefChef-AI-cooking-assistant-turn-youtube-to-recipe5-youtube-creators.png" alt="YouTubeクリエイター - 人気料理チャンネル" width="220" />
</p>

<p align="center">
  <img src="assets/demo.gif" alt="ChefChefデモ - YouTube料理動画をハンズフリーレシピに" width="300" />
</p>

## 主な機能

### 🎬 動画 → 構造化レシピステップ

AIが動画を分析し、正確な材料、分量、調理手順、タイムスタンプを抽出 — すべて元の動画と同期。もう巻き戻す必要はありません。

### 🎙️ 音声操作 & AI Q&A

ハンズフリーで料理。**「次のステップ」**と言えば進み、料理中に質問もできます：

> *「バターの代わりに油を使えますか？」*
> *「玉ねぎの火の通り具合はどう判断すればいいですか？」*

ChefChefは今どのステップにいるかを把握し、文脈に合った回答をします — まるでシェフが隣にいるように。

### 🌍 即時翻訳（5言語対応）

日本語、韓国語、中国語、英語のYouTubeクリエイターのレシピを発見 — すべてあなたの言語に翻訳。

| 言語 | 状態 |
|------|------|
| 🇺🇸 英語 | ✅ 対応 |
| 🇯🇵 日本語 | ✅ 対応 |
| 🇰🇷 韓国語 | ✅ 対応 |
| 🇹🇼 繁体字中国語 | ✅ 対応 |
| 🇨🇳 簡体字中国語 | ✅ 対応 |

### 📱 モバイルファースト

モバイルアプリはキッチンでの使用に最適化されています：

- **音声ファーストナビゲーション** — 手が汚れていても画面に触れない
- **ステップ自動追従** — 料理しながらレシピが進む
- **オフライン対応** — レシピはキャッシュされてキッチンで使える
- **スマートリマインダー** — iOSリマインダーと連携して献立計画

## 使い方

```
1. レシピを見つける    →  ChefChefで検索するか、YouTubeの料理URLを貼り付け
2. AIがステップを抽出  →  材料、手順、タイミング — すべて自動で構造化
3. ハンズフリーで料理  →  音声操作、質問、翻訳 — すべてリアルタイム
```

## 技術スタック

| レイヤー | 技術 |
|---------|------|
| **ウェブ** | Next.js 15, React 19, TypeScript, Tailwind CSS |
| **モバイル** | React Native (Expo SDK 54) |
| **バックエンド** | Supabase (PostgreSQL + Auth) |
| **AI / LLM** | Qwen (Alibaba), DeepSeek, GLM-4 (Zhipu AI), Moonshot (Kimi), OpenAI GPT, Claude (Anthropic), Gemini, Mistral |
| **音声 & NLP** | Azure AI Speech, OpenAI Whisper, Google Cloud Speech-to-Text |
| **デプロイ** | Vercel（ウェブ）, EAS Build（モバイル） |
| **i18n** | 5言語、完全ローカライズされたUI+コンテンツ |

## アーキテクチャ

ChefChefは共有ビジネスロジックを持つクロスプラットフォームアプリケーションです：

```
┌──────────────────────────────────────────────────┐
│                   クライアント                     │
│                                                   │
│   ┌─────────────┐          ┌──────────────────┐  │
│   │  ウェブアプリ │          │  モバイルアプリ   │  │
│   │  (Next.js)  │          │ (React Native)   │  │
│   │  chefchef.  │          │  iOS / Android   │  │
│   │    app      │          │                  │  │
│   └──────┬──────┘          └────────┬─────────┘  │
│          │                          │             │
│          └──────────┬───────────────┘             │
│                     │                             │
│            ┌────────▼────────┐                    │
│            │  共有モジュール  │                    │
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
         │   AIオーケストレーション  │
         │                         │
         │  ┌───────────────────┐  │
         │  │  LLMルーター       │  │
         │  │  (マルチプロバイダ) │  │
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
         │  │  音声エンジン      │  │
         │  │  Azure · Whisper  │  │
         │  │  Cloud STT        │  │
         │  └───────────────────┘  │
         └─────────────────────────┘
```

## オープンソースの範囲

このリポジトリには、ChefChefの**UIコンポーネントとローカリゼーションファイル**が含まれています。AIエンジン、バックエンドサービス、コアインフラは独自技術です。

## コントリビューション

コントリビューションを歓迎します！詳細は[CONTRIBUTING.md](CONTRIBUTING.md)をご覧ください。

特に歓迎するコントリビューション：

- 🌍 **翻訳** — より多くの言語サポートにご協力ください
- 🎨 **UI改善** — アクセシビリティの向上、デザインの調整
- 🐛 **バグ報告** — 問題を見つけたらお知らせください
- 📖 **ドキュメント** — コードベースの理解を助ける

## リンク

| リソース | URL |
|---------|-----|
| 🌐 ウェブサイト | [www.chefchef.app](https://www.chefchef.app) |
| 📱 iOSアプリ | [App Store](https://apps.apple.com/us/app/chefchef-ai-cooking-assistant/id6754978898) |
| 🤖 Androidアプリ | [Google Play](https://play.google.com/store/apps/details?id=com.chefchef.mobile) |
| 🐛 バグ報告 | [GitHub Issues](https://github.com/KYCgrayson/chefchef-app/issues) |

## ライセンス

このプロジェクトは[MITライセンス](LICENSE)の下でライセンスされています。

---

<p align="center">
  <strong>YouTubeは観るためのもの。ChefChefは料理するためのもの。</strong>
</p>

<p align="center">
  <a href="https://www.chefchef.app">ChefChefを無料で試す →</a>
</p>
