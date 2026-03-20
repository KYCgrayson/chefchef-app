import type { AppPromoTranslations } from '@/types/translations';

export const appPromo: AppPromoTranslations = {
  fab: {
    collapsed: '下載 App',
    title: 'ChefChef 行動應用程式',
    subtitle: '解鎖進階功能',
    features: {
      voiceQa: '烹飪時語音問答',
      translation: '即時食譜翻譯',
      perks: '兌換等級獎勵',
      unlock: '解鎖單一食譜',
      // PWA features for Android
      quickAccess: '從主畫面快速存取',
      worksOffline: '離線也能使用',
      noDownload: '無需下載安裝',
    },
    downloadIos: '從 App Store 下載',
    androidSoon: 'Android 即將推出',
    scanQr: '掃描下載',
    close: '關閉',
    // Android PWA specific
    addToHomeScreen: '加入主畫面',
    addToHomeTitle: '加入主畫面',
    addToHomeSubtitle: '獲得完整體驗',
    recipeContextMessage: '在 App 中使用語音導航烹飪',
    // Android beta testing
    androidBetaJoin: '加入 Android Beta 測試',
    androidBetaPlayStore: '在 Google Play 下載（Beta）',
  },
  download: {
    pageTitle: '下載 ChefChef App',
    pageSubtitle: '您的 AI 烹飪助手 — YouTube 食譜專用',
    heroTitle: '用 ChefChef 聰明料理',
    heroSubtitle: '語音控制烹飪、即時翻譯、進階功能',
    featureVoiceQa: '語音問答',
    featureVoiceQaDesc: '烹飪時提問，即時獲得解答',
    featureTranslation: '即時翻譯',
    featureTranslationDesc: '將任何食譜翻譯成您的語言',
    featurePerks: '兌換獎勵',
    featurePerksDesc: '使用獲得的獎勵和等級特權',
    featureUnlock: '解鎖食譜',
    featureUnlockDesc: '單次付費解鎖個別食譜',
    iosAvailable: 'iOS 版本已上線',
    androidComingSoon: 'Android 即將推出',
    scanToDownload: '掃描下載',
  },
  mobileAppModal: {
    title: '用手機煮更方便',
    description: '語音控制、步驟導航，煮菜不用一直盯螢幕',
    benefit1: '語音控制，有問題就問 AI 食譜',
    benefit2: '步驟自動跟隨，不怕跟丟',
    benefit3: '食譜翻譯，世界各地的菜都能煮',
    ctaIos: '在 App Store 下載',
    ctaAndroidBeta: '加入 Android 測試計劃',
    ctaAndroid: '在 Google Play 下載',
    dismiss: '稍後再說',
  },
} as const;
