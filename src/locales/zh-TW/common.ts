import type { CommonTranslations } from '@/types/translations';

export const common: CommonTranslations = {
  // Loading states
  loading: '載入中...',
  loadingMore: '載入更多...',
  refreshing: '重新整理中...',

  // Actions
  save: '儲存',
  cancel: '取消',
  confirm: '確認',
  delete: '刪除',
  edit: '編輯',
  share: '分享',
  copy: '複製',
  copyLink: '複製連結',
  copied: '已複製!',
  close: '關閉',
  done: '完成',
  retry: '重試',
  reload: '重新載入',
  ok: '確定',

  // Errors
  error: '發生錯誤',
  errorOccurred: '發生錯誤',
  tryAgain: '再試一次',
  success: '成功',
  failed: '失敗',

  // Search
  searchPlaceholder: '搜尋食譜或貼上連結',
  searchPlaceholders: [
    '搜尋食譜',
    '貼上 YouTube 連結',
    '麻婆豆腐',
    '拉麵',
    'Smash burger',
    '杜拜巧克力',
  ],

  // Auth
  loginRequired: '需要登入',
  pleaseSignIn: '請登入',

  // Generic
  pleaseTryAgain: '請重試',

  // Time
  justNow: '剛剛',
  minAgo: '{{count}}分鐘前',
  hoursAgo: '{{count}}小時前',
  daysAgo: '{{count}}天前',

  // Units
  minute: '分鐘',
  minutes: '分鐘',
  hour: '小時',
  hours: '小時',
  serving: '人份',
  servings: '人份',

  // Difficulty
  easy: '簡單',
  medium: '中等',
  hard: '困難',

  // Status
  status: '狀態',
  notSet: '未設定',

  // Dismissal
  maybeLater: '稍後再說',
} as const;
