import type { QueueSubmissionTranslations } from '@/types/translations';

export const queueSubmission: QueueSubmissionTranslations = {
  checkingExisting: '檢查食譜是否已存在...',
  savingTime: '為您節省等待時間',
  processingRequest: '正在處理您的食譜請求',
  processingDescription: '我們已自動提交這個 YouTube 影片進行分析，正在為您生成結構化食譜',
  videoToAnalyze: '📹 待分析影片',
  submitSuccess: '提交成功！',
  goodNews: '🎉 好消息！這個食譜已經分析完成',
  redirecting: '正在為您跳轉...',
  queuePosition: '隊列位置',
  estimatedWaitTime: '預計等待時間',
  membershipLevel: '會員等級',
  premium: '⭐ Premium (~5分鐘)',
  free: '🥄 Free (~30分鐘)',
  notificationReady: '✨ 分析完成後我們會通知您！您可以關閉此頁面',
  submitFailed: '提交失敗',
  retry: '重試',
  submittingRequest: '正在提交分析請求...',
  addingToQueue: '請稍候，我們正在將您的影片加入處理隊列',
  analysisProcess: '分析過程',
  analysisDescription: '我們的 AI 會提取影片字幕、分析烹飪步驟並生成結構化食譜，包含食材清單和詳細步驟',
  processingTime: '處理時間',
  processingTimeDescription: 'Free 用戶：~30 分鐘\nPremium 用戶：~5 分鐘',
  networkError: '網路錯誤，請重試'
} as const;