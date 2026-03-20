import type { CommonTranslations } from '@/types/translations';

export const common: CommonTranslations = {
  // Loading states
  loading: '読み込み中...',
  loadingMore: 'さらに読み込み中...',
  refreshing: '更新中...',

  // Actions
  save: '保存',
  cancel: 'キャンセル',
  confirm: '確認',
  delete: '削除',
  edit: '編集',
  share: '共有',
  copy: 'コピー',
  copyLink: 'リンクをコピー',
  copied: 'コピーしました!',
  close: '閉じる',
  done: '完了',
  retry: '再試行',
  reload: 'リロード',
  ok: 'OK',

  // Errors
  error: 'エラーが発生しました',
  errorOccurred: 'エラーが発生しました',
  tryAgain: '再試行',
  success: '成功',
  failed: '失敗',

  // Search
  searchPlaceholder: 'レシピを検索またはURLを貼り付け',
  searchPlaceholders: [
    'レシピを検索',
    'YouTube URLを貼り付け',
    '麻婆豆腐',
    'ラーメン',
    'スマッシュバーガー',
    'ドバイチョコレート',
  ],

  // Auth
  loginRequired: 'ログインが必要です',
  pleaseSignIn: 'サインインしてください',

  // Generic
  pleaseTryAgain: 'もう一度お試しください',

  // Time
  justNow: 'たった今',
  minAgo: '{{count}}分前',
  hoursAgo: '{{count}}時間前',
  daysAgo: '{{count}}日前',

  // Units
  minute: '分',
  minutes: '分',
  hour: '時間',
  hours: '時間',
  serving: '人分',
  servings: '人分',

  // Difficulty
  easy: '簡単',
  medium: '普通',
  hard: '難しい',

  // Status
  status: 'ステータス',
  notSet: '未設定',

  // Dismissal
  maybeLater: 'また後で',
} as const;
