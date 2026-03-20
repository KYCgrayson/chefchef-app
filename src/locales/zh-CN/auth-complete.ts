import type { AuthCompleteTranslations } from '@/types/translations';

export const authComplete: AuthCompleteTranslations = {
  // Header
  welcome: '欢迎加入 ChefChef！',
  subtitle: '让我们设置您的偏好',

  // User info
  connected: '已连接 Google 账号',
  connectedApple: '已连接 Apple 账号',

  // Preferences
  language: '偏好语言',
  region: '您的地区',
  regionHint: '用于食谱推荐',
  selectRegion: '选择您的地区...',

  // Marketing consent
  marketingConsent: {
    title: '专属优惠与更新',
    description: '获得专属折扣、免费积分、抢先体验，以及问卷调查、博客文章和产品更新。随时可取消订阅。',
  },

  // Premium trial
  // [Apple Review 3.1.1] Trial removed from web - handled via App Store on mobile
  trialTitle: '14 天 Premium 试用',
  trialUsedTitle: '已使用过试用',
  trialUsedSubtitle: '您可随时订阅高级会员',
  oneTrialOnly: '每个账号仅有一次免费试用',
  benefits: {
    voiceControl: '烹饪时语音控制',
    translations: '以您的语言阅读食谱',
    voiceQA: '实时语音问答',
    adFree: '无广告体验',
    priority: '优先处理食谱分析',
  },

  // Actions
  startTrial: '开始免费试用',
  activating: '激活中...',
  continueAsFree: '继续',
  continue: '继续',
  saving: '保存中...',

  // Browser language mismatch warning
  browserLanguageHint: '您的浏览器语言是',
  switchTo: '切换至',

  // Validation
  regionRequired: '请选择您的地区以继续',

  // Success messages
  trialStarted: 'Premium 试用已激活！',
  trialMessage: '享受 14 天的 Premium 功能',
  setupComplete: '设置完成！',
  freeMessage: '试着搜索你最爱的 YouTube 烹饪频道吧！',
} as const;
