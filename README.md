<p align="center">
  <a href="https://www.chefchef.app">
    <img src="assets/logo.png" alt="ChefChef Logo" width="200" />
  </a>
</p>

<h1 align="center">ChefChef — Turn YouTube Cooking Videos into Hands-Free Recipes</h1>

<p align="center">
  <strong>AI Cooking Agent</strong> · Voice Control · Real-Time Q&A · Instant Translation
</p>

<p align="center">
  <a href="https://www.chefchef.app">Website</a> ·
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
  <img src="https://img.shields.io/badge/Languages-5-orange" alt="5 Languages" />
  <img src="https://img.shields.io/badge/Recipes-2000%2B-red" alt="2000+ Recipes" />
</p>

---

## The Problem

You find an amazing cooking video on YouTube. You start cooking. Then:

- 🔁 **Constant pausing** — hands are wet, tapping the screen every 30 seconds
- 🤷 **Lost in the video** — "Wait, how much soy sauce was that?"
- 🌍 **Language barrier** — great recipe, but it's in Japanese

YouTube is built for **watching**. Not for **cooking**.

## The Solution

**ChefChef** is an AI Cooking Agent that transforms any YouTube cooking video into an interactive, hands-free cooking experience.

Paste a YouTube link → get structured steps → cook with voice control.

<!-- TODO: Add product screenshot or GIF here -->
<!-- <p align="center"><img src="assets/screenshot-hero.png" alt="ChefChef in action" width="800" /></p> -->

## Features

### 🎬 Video → Structured Recipe Steps

AI analyzes the video and extracts precise ingredients, measurements, cooking steps, and timestamps — all synced with the original video. No more rewinding.

### 🎙️ Voice Control & AI Q&A

Cook hands-free. Say **"next step"** to advance, or ask questions mid-recipe:

> *"Can I substitute butter for oil?"*
> *"How do I know when the onions are ready?"*

ChefChef knows which step you're on and gives context-aware answers — like having a chef standing next to you.

### 🌍 Instant Translation (5 Languages)

Discover recipes from Japanese, Korean, Chinese, and English-speaking YouTube creators — all translated into your language.

| Language | Status |
|----------|--------|
| 🇺🇸 English | ✅ Supported |
| 🇯🇵 Japanese | ✅ Supported |
| 🇰🇷 Korean | ✅ Supported |
| 🇹🇼 Traditional Chinese | ✅ Supported |
| 🇨🇳 Simplified Chinese | ✅ Supported |

### 📱 Mobile-First Experience

The mobile app is where the magic happens — optimized for kitchen use:

- **Voice-first navigation** — no touching the screen with messy hands
- **Step auto-follow** — the recipe advances as you cook
- **Offline-friendly** — recipes are cached for kitchen use
- **Smart reminders** — integrates with iOS Reminders for meal planning

## How It Works

```
1. Find a recipe      →  Search on ChefChef or paste any YouTube cooking URL
2. AI extracts steps  →  Ingredients, steps, timing — all structured automatically
3. Cook hands-free    →  Voice control, ask questions, translate — all in real-time
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Web** | Next.js 15, React 19, TypeScript, Tailwind CSS |
| **Mobile** | React Native (Expo SDK 54), Hermes Engine |
| **Backend** | Supabase (PostgreSQL + Auth + Realtime + Storage) |
| **AI** | Google Gemini (recipe analysis), Azure Speech (voice) |
| **Search** | Vector embeddings (pgvector) + keyword search |
| **Analytics** | Mixpanel, PostHog, Sentry |
| **Deployment** | Vercel (web), EAS Build (mobile) |
| **i18n** | 5 languages, fully localized UI + content |

## Architecture

ChefChef is a cross-platform application with shared business logic:

```
┌──────────────────────────────────────────────────┐
│                    Clients                        │
│                                                   │
│   ┌─────────────┐          ┌──────────────────┐  │
│   │   Web App   │          │   Mobile App     │  │
│   │  (Next.js)  │          │ (React Native)   │  │
│   │  chefchef.  │          │  iOS / Android   │  │
│   │    app      │          │                  │  │
│   └──────┬──────┘          └────────┬─────────┘  │
│          │                          │             │
│          └──────────┬───────────────┘             │
│                     │                             │
│            ┌────────▼────────┐                    │
│            │  Shared Module  │                    │
│            │  (@shared/)     │                    │
│            │  Types, Utils,  │                    │
│            │  Services       │                    │
│            └────────┬────────┘                    │
└─────────────────────┼────────────────────────────┘
                      │
         ┌────────────▼────────────┐
         │      Supabase           │
         │  PostgreSQL + Auth      │
         │  + Edge Functions       │
         │  + Vector Search        │
         └────────────┬────────────┘
                      │
         ┌────────────▼────────────┐
         │     AI Services         │
         │  Google Gemini (recipe) │
         │  Azure Speech (voice)   │
         │  pgvector (search)      │
         └─────────────────────────┘
```

### Shared Modules (`@shared/`)

Code shared between web and mobile — edit once, both platforms update:

- **Types** — `Recipe`, `UserProfile`, `Comment`, `Favorite`
- **Utils** — Language mapping, cooking time formatting, difficulty colors
- **Services** — API client, auth helpers, favorites, analytics
- **Hooks** — Step auto-follow, shared UI logic
- **Constants** — Cooking voice commands, supported languages

## Repository Structure

```
chefchef/
├── src/                    # Next.js web application
│   ├── app/                # App Router pages & API routes
│   │   ├── [locale]/       # Localized pages (5 languages)
│   │   └── api/            # Backend API endpoints
│   ├── components/         # React components
│   ├── services/           # Core business logic
│   ├── locales/            # i18n translation strings
│   └── lib/                # Supabase clients & utilities
├── mobile/                 # React Native (Expo) app
│   ├── app/                # Expo Router screens
│   ├── components/         # Native UI components
│   ├── services/           # Native services (voice, payments)
│   └── locales/            # Mobile i18n strings
├── shared/                 # Cross-platform shared code
│   ├── types/              # TypeScript interfaces
│   ├── utils/              # Utility functions
│   ├── services/           # Shared API services
│   └── hooks/              # Shared React hooks
└── supabase/               # Database migrations & seeds
```

## What's Open Source

This repository contains the **frontend UI, shared modules, and localization** for ChefChef:

| Open Source | Private |
|------------|---------|
| UI components (web + mobile) | AI recipe analysis engine |
| Shared types & utilities | Search ranking algorithms |
| i18n translation strings | AI prompts & models |
| Language mapping utilities | API route implementations |
| Contributing guidelines | Database migrations |

We believe in open source for the parts that benefit the community, while keeping our core AI capabilities proprietary.

## Contributing

We welcome contributions! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

Areas where contributions are especially welcome:

- 🌍 **Translations** — Help us support more languages
- 🎨 **UI improvements** — Better accessibility, design tweaks
- 🐛 **Bug reports** — Found something off? Let us know
- 📖 **Documentation** — Help others understand the codebase

## Links

| Resource | URL |
|----------|-----|
| 🌐 Website | [www.chefchef.app](https://www.chefchef.app) |
| 📱 iOS App | [App Store](https://apps.apple.com/us/app/chefchef-ai-cooking-assistant/id6754978898) |
| 🤖 Android App | [Google Play](https://play.google.com/store/apps/details?id=com.chefchef.mobile) |
| 🐛 Bug Reports | [GitHub Issues](https://github.com/KYCgrayson/chefchef-app/issues) |

## License

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">
  <strong>YouTube is for watching. ChefChef is for cooking.</strong>
</p>

<p align="center">
  <a href="https://www.chefchef.app">Try ChefChef Free →</a>
</p>
