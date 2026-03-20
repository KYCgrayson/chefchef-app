import type { QueueSubmissionTranslations } from '@/types/translations';

export const queueSubmission: QueueSubmissionTranslations = {
  checkingExisting: '检查食谱是否已存在...',
  savingTime: '为您节省等待时间',
  processingRequest: '正在处理您的食谱请求',
  processingDescription: '我们已自动提交这个 YouTube 视频进行分析，正在为您生成结构化食谱',
  videoToAnalyze: '📹 待分析视频',
  submitSuccess: '提交成功！',
  goodNews: '🎉 好消息！这个食谱已经分析完成',
  redirecting: '正在为您跳转...',
  queuePosition: '队列位置',
  estimatedWaitTime: '预计等待时间',
  membershipLevel: '会员等级',
  premium: '⭐ Premium (~5分钟)',
  free: '🥄 Free (~30分钟)',
  notificationReady: '✨ 分析完成后我们会通知您！您可以关闭此页面',
  submitFailed: '提交失败',
  retry: '重试',
  submittingRequest: '正在提交分析请求...',
  addingToQueue: '请稍候，我们正在将您的视频加入处理队列',
  analysisProcess: '分析过程',
  analysisDescription: '我们的 AI 会提取视频字幕、分析烹饪步骤并生成结构化食谱，包含食材清单和详细步骤',
  processingTime: '处理时间',
  processingTimeDescription: 'Free 用户：~30 分钟\nPremium 用户：~5 分钟',
  networkError: '网络错误，请重试'
} as const;