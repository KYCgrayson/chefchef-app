import type { AppPromoTranslations } from '@/types/translations';

export const appPromo: AppPromoTranslations = {
  fab: {
    collapsed: 'アプリを入手',
    title: 'ChefChef モバイルアプリ',
    subtitle: 'プレミアム機能を解除',
    features: {
      voiceQa: '調理中の音声Q&A',
      translation: 'レシピの即時翻訳',
      perks: 'レベル特典の交換',
      unlock: '単品レシピの解除',
      // PWA features for Android
      quickAccess: 'ホーム画面からすぐにアクセス',
      worksOffline: 'オフラインでも使用可能',
      noDownload: 'ダウンロード不要',
    },
    downloadIos: 'App Store でダウンロード',
    androidSoon: 'Android 近日公開',
    scanQr: 'スキャンしてダウンロード',
    close: '閉じる',
    // Android PWA specific
    addToHomeScreen: 'ホーム画面に追加',
    addToHomeTitle: 'ホーム画面に追加',
    addToHomeSubtitle: 'フル機能を体験',
    recipeContextMessage: 'アプリで音声ガイド料理',
    // Android beta testing
    androidBetaJoin: 'Android ベータに参加',
    androidBetaPlayStore: 'Google Play で入手（ベータ）',
  },
  download: {
    pageTitle: 'ChefChef アプリをダウンロード',
    pageSubtitle: 'YouTube レシピの AI クッキングエージェント',
    heroTitle: 'ChefChef でスマートに料理',
    heroSubtitle: '音声操作、即時翻訳、プレミアム機能',
    featureVoiceQa: '音声 Q&A',
    featureVoiceQaDesc: '調理中に質問して、すぐに回答を得る',
    featureTranslation: '即時翻訳',
    featureTranslationDesc: 'レシピをお好みの言語に翻訳',
    featurePerks: '特典交換',
    featurePerksDesc: '獲得した報酬とレベル特典を使用',
    featureUnlock: 'レシピ解除',
    featureUnlockDesc: '個別のレシピを一度の支払いで解除',
    iosAvailable: 'iOS 版が利用可能',
    androidComingSoon: 'Android 近日公開',
    scanToDownload: 'スキャンしてダウンロード',
  },
  mobileAppModal: {
    title: 'スマホでもっと便利に料理',
    description: '音声操作とステップナビで、画面を見なくても料理できます',
    benefit1: '音声操作 — AI レシピに何でも聞ける',
    benefit2: 'ステップ自動追従、迷わない',
    benefit3: 'レシピ翻訳、世界中の料理を作ろう',
    ctaIos: 'App Store でダウンロード',
    ctaAndroidBeta: 'Android ベータに参加',
    ctaAndroid: 'Google Play でダウンロード',
    dismiss: 'あとで',
  },
} as const;
