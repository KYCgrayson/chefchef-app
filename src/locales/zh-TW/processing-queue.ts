import type { ProcessingQueueTranslations } from '@/types/translations';

export const processingQueue: ProcessingQueueTranslations = {
  // Badge & Panel
  title: '正在烹調中',
  badgeLabel: '處理中的任務',
  tasksUnit: '道菜',
  noTasks: '目前沒有進行中的任務',
  viewRecipe: '查看',
  adminNotified: '已通知管理員調查',
  premiumHint: '升級 Premium 可享優先處理',

  // Stages (cooking-themed)
  stages: {
    preparing: '備料中',
    cooking: '開火中',
    seasoning: '調味中',
    plating: '擺盤中',
    retrying: '味道怪怪的，準備再試一次…',
    served: '上菜了',
    failed: '火候怪怪的，這次沒煮成功',
  },

  // Submission Success Modal
  submitSuccessTitle: '提交成功！',
  submitSuccessMessage: '您的食譜正在準備中',
  canLeaveNow: '您可以離開此頁面',
  willNotify: '完成後會通知您',
  trackProgress: '右上角可追蹤進度',
  premiumFaster: '升級 Premium 可享優先處理',
  gotIt: '知道了',
  preparingYourRecipe: '正在準備您的食譜',
} as const;
