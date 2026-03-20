import type { AuthCompleteTranslations } from '@/types/translations';

export const authComplete: AuthCompleteTranslations = {
  // Header
  welcome: '歡迎加入 ChefChef！',
  subtitle: '讓我們設定您的偏好',

  // User info
  connected: '已連結 Google 帳號',
  connectedApple: '已連結 Apple 帳號',

  // Preferences
  language: '偏好語言',
  region: '您的地區',
  regionHint: '用於食譜推薦',
  selectRegion: '選擇您的地區...',

  // Marketing consent
  marketingConsent: {
    title: '專屬優惠與更新',
    description: '獲得專屬折扣、免費點數、搶先體驗，以及問卷調查、部落格文章和產品更新。隨時可取消訂閱。',
  },

  // Premium trial
  // [Apple Review 3.1.1] Trial removed from web - handled via App Store on mobile
  trialTitle: '14 天 Premium 試用',
  trialUsedTitle: '已使用過試用',
  trialUsedSubtitle: '您可隨時訂閱高級會員',
  oneTrialOnly: '每個帳號僅有一次免費試用',
  benefits: {
    voiceControl: '料理時語音控制',
    translations: '以您的語言閱讀食譜',
    voiceQA: '即時語音問答',
    adFree: '無廣告體驗',
    priority: '優先處理食譜分析',
  },

  // Actions
  startTrial: '開始免費試用',
  activating: '啟用中...',
  continueAsFree: '繼續',
  continue: '繼續',
  saving: '儲存中...',

  // Browser language mismatch warning
  browserLanguageHint: '您的瀏覽器語言是',
  switchTo: '切換至',

  // Validation
  regionRequired: '請選擇您的地區以繼續',

  // Success messages
  trialStarted: 'Premium 試用已啟用！',
  trialMessage: '享受 14 天的 Premium 功能',
  setupComplete: '設定完成！',
  freeMessage: '試著搜尋你最愛的 YouTube 烹飪頻道吧！',
} as const;
