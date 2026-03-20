import type { QueueSubmissionTranslations } from '@/types/translations';

export const queueSubmission: QueueSubmissionTranslations = {
  checkingExisting: 'レシピが既に存在するか確認中...',
  savingTime: '待ち時間を節約',
  processingRequest: 'レシピリクエストを処理中',
  processingDescription: 'このYouTubeビデオを自動的に分析に提出し、構造化されたレシピを作成しています',
  videoToAnalyze: '📹 分析対象動画',
  submitSuccess: '提出成功！',
  goodNews: '🎉 良いニュース！このレシピは既に分析済みです',
  redirecting: 'リダイレクト中...',
  queuePosition: 'キュー位置',
  estimatedWaitTime: '予想待ち時間',
  membershipLevel: 'メンバーシップレベル',
  premium: '⭐ Premium (~5分)',
  free: '🥄 Free (~30分)',
  notificationReady: '✨ 分析完了後に通知します！このページを閉じても大丈夫です',
  submitFailed: '提出失敗',
  retry: '再試行',
  submittingRequest: '分析リクエスト提出中...',
  addingToQueue: 'お待ちください、動画を処理キューに追加しています',
  analysisProcess: '分析プロセス',
  analysisDescription: '私たちのAIが動画の字幕を抽出し、料理の手順を分析して構造化されたレシピを生成します',
  processingTime: '処理時間',
  processingTimeDescription: 'Freeユーザー：~30分\nPremiumユーザー：~5分',
  networkError: 'ネットワークエラー、再試行してください'
} as const;