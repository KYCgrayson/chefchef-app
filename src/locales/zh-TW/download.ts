import type { DownloadTranslations } from '@/types/translations';

export const download: DownloadTranslations = {
  hero: {
    title: 'ChefChef 行動應用程式',
    subtitle: '體驗語音控制和 AI 食譜助手帶來的免手操作烹飪體驗。',
  },
  downloadSection: {
    title: '立即下載',
    subtitle: '使用語音控制和 AI 助手獲得完整的烹飪體驗。',
    appStoreLabel: '下載於',
    appStoreName: 'App Store',
    googlePlayLabel: '即將推出',
    googlePlayName: 'Google Play',
  },
  androidBeta: {
    title: 'Android 搶先體驗',
    joinButton: '下載搶先體驗版',
    signInButton: '登入以下載搶先體驗版',
    successTitle: '已登記！',
    successMessage: '我們會盡快開通您的下載權限，届時將以 Email 通知您。',
    installGuide: '',
    playStoreButton: '',
  },
  features: {
    voiceControl: {
      title: '語音控制導航',
      description: '烹飪時使用語音指令免手操作瀏覽食譜',
    },
    aiTranslation: {
      title: 'AI 食譜翻譯',
      description: '即時將任何食譜翻譯成您偏好的語言',
    },
    aiAssistant: {
      title: 'AI 烹飪助手問答',
      description: '烹飪時詢問技巧、替代食材等相關問題',
    },
    priorityProcessing: {
      title: '優先食譜處理',
      description: '透過優先佇列存取更快獲得您的食譜分析',
    },
  },
} as const;
