import type { ProcessingQueueTranslations } from '@/types/translations';

export const processingQueue: ProcessingQueueTranslations = {
  // Badge & Panel
  title: '正在烹调中',
  badgeLabel: '处理中的任务',
  tasksUnit: '道菜',
  noTasks: '目前没有进行中的任务',
  viewRecipe: '查看',
  adminNotified: '已通知管理员调查',
  premiumHint: '升级 Premium 可享优先处理',

  // Stages (cooking-themed)
  stages: {
    preparing: '备料中',
    cooking: '开火中',
    seasoning: '调味中',
    plating: '摆盘中',
    retrying: '味道怪怪的，准备再试一次…',
    served: '上菜了',
    failed: '火候怪怪的，这次没煮成功',
  },

  // Submission Success Modal
  submitSuccessTitle: '提交成功！',
  submitSuccessMessage: '您的食谱正在准备中',
  canLeaveNow: '您可以离开此页面',
  willNotify: '完成后会通知您',
  trackProgress: '右上角可追踪进度',
  premiumFaster: '升级 Premium 可享优先处理',
  gotIt: '知道了',
  preparingYourRecipe: '正在准备您的食谱',
} as const;
