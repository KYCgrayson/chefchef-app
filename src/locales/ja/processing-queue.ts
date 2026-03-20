import type { ProcessingQueueTranslations } from '@/types/translations';

export const processingQueue: ProcessingQueueTranslations = {
  // Badge & Panel
  title: '調理中',
  badgeLabel: '処理中のタスク',
  tasksUnit: '品',
  noTasks: '進行中のタスクはありません',
  viewRecipe: '見る',
  adminNotified: '管理者に調査を依頼しました',
  premiumHint: 'Premiumにアップグレードで優先処理',

  // Stages (cooking-themed)
  stages: {
    preparing: '下ごしらえ中',
    cooking: '加熱中',
    seasoning: '味付け中',
    plating: '盛り付け中',
    retrying: 'ちょっと味が変…もう一度試します',
    served: '完成！',
    failed: 'うまくいきませんでした',
  },

  // Submission Success Modal
  submitSuccessTitle: '送信完了！',
  submitSuccessMessage: 'レシピを準備中です',
  canLeaveNow: 'このページを離れても大丈夫です',
  willNotify: '完了したらお知らせします',
  trackProgress: '右上で進捗を確認できます',
  premiumFaster: 'Premiumで優先処理',
  gotIt: 'わかりました',
  preparingYourRecipe: 'レシピを準備中',
} as const;
