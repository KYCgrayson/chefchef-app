import type { AppPromoTranslations } from '@/types/translations';

export const appPromo: AppPromoTranslations = {
  fab: {
    collapsed: '下载 App',
    title: 'ChefChef 移动应用',
    subtitle: '解锁高级功能',
    features: {
      voiceQa: '烹饪时语音问答',
      translation: '即时食谱翻译',
      perks: '兑换等级奖励',
      unlock: '解锁单个食谱',
      // PWA features for Android
      quickAccess: '从主屏幕快速访问',
      worksOffline: '离线也能使用',
      noDownload: '无需下载安装',
    },
    downloadIos: '从 App Store 下载',
    androidSoon: 'Android 即将推出',
    scanQr: '扫描下载',
    close: '关闭',
    // Android PWA specific
    addToHomeScreen: '添加到主屏幕',
    addToHomeTitle: '添加到主屏幕',
    addToHomeSubtitle: '获得完整体验',
    recipeContextMessage: '在 App 中使用语音导航烹饪',
    // Android beta testing
    androidBetaJoin: '加入 Android Beta 测试',
    androidBetaPlayStore: '在 Google Play 下载（Beta）',
  },
  download: {
    pageTitle: '下载 ChefChef App',
    pageSubtitle: '您的 AI 烹饪助手 — YouTube 食谱专用',
    heroTitle: '用 ChefChef 智能烹饪',
    heroSubtitle: '语音控制烹饪、即时翻译、高级功能',
    featureVoiceQa: '语音问答',
    featureVoiceQaDesc: '烹饪时提问，即时获得解答',
    featureTranslation: '即时翻译',
    featureTranslationDesc: '将任何食谱翻译成您的语言',
    featurePerks: '兑换奖励',
    featurePerksDesc: '使用获得的奖励和等级特权',
    featureUnlock: '解锁食谱',
    featureUnlockDesc: '单次付费解锁个别食谱',
    iosAvailable: 'iOS 版本已上线',
    androidComingSoon: 'Android 即将推出',
    scanToDownload: '扫描下载',
  },
  mobileAppModal: {
    title: '用手机煮更方便',
    description: '语音控制、步骤导航，做菜不用一直盯屏幕',
    benefit1: '语音控制，有问题就问 AI 食谱',
    benefit2: '步骤自动跟随，不怕跟丢',
    benefit3: '食谱翻译，世界各地的菜都能做',
    ctaIos: '在 App Store 下载',
    ctaAndroidBeta: '加入 Android 测试计划',
    ctaAndroid: '在 Google Play 下载',
    dismiss: '稍后再说',
  },
} as const;
