import type { DownloadTranslations } from '@/types/translations';

export const download: DownloadTranslations = {
  hero: {
    title: 'ChefChef 移动应用',
    subtitle: '体验语音控制和 AI 食谱助手带来的免手操作烹饪体验。',
  },
  downloadSection: {
    title: '立即下载',
    subtitle: '使用语音控制和 AI 助手获得完整的烹饪体验。',
    appStoreLabel: '下载于',
    appStoreName: 'App Store',
    googlePlayLabel: '即将推出',
    googlePlayName: 'Google Play',
  },
  androidBeta: {
    title: 'Android 抢先体验',
    joinButton: '下载抢先体验版',
    signInButton: '登录以下载抢先体验版',
    successTitle: '已登记！',
    successMessage: '我们会尽快开通您的下载权限，届时将以 Email 通知您。',
    installGuide: '',
    playStoreButton: '',
  },
  features: {
    voiceControl: {
      title: '语音控制导航',
      description: '烹饪时使用语音指令免手操作浏览食谱',
    },
    aiTranslation: {
      title: 'AI 食谱翻译',
      description: '即时将任何食谱翻译成您偏好的语言',
    },
    aiAssistant: {
      title: 'AI 烹饪助手问答',
      description: '烹饪时询问技巧、替代食材等相关问题',
    },
    priorityProcessing: {
      title: '优先食谱处理',
      description: '通过优先队列访问更快获得您的食谱分析',
    },
  },
} as const;
