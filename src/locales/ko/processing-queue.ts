import type { ProcessingQueueTranslations } from '@/types/translations';

export const processingQueue: ProcessingQueueTranslations = {
  // Badge & Panel
  title: '조리 중',
  badgeLabel: '처리 중인 작업',
  tasksUnit: '개 레시피',
  noTasks: '진행 중인 작업이 없습니다',
  viewRecipe: '보기',
  adminNotified: '관리자에게 조사를 요청했습니다',
  premiumHint: 'Premium으로 업그레이드하여 우선 처리를 받으세요',

  // Stages (cooking-themed)
  stages: {
    preparing: '재료 준비 중',
    cooking: '가열 중',
    seasoning: '양념 중',
    plating: '플레이팅 중',
    retrying: '뭔가 이상해요, 다시 시도합니다…',
    served: '완성!',
    failed: '이런, 이번엔 잘 안됐네요',
  },

  // Submission Success Modal
  submitSuccessTitle: '제출 완료!',
  submitSuccessMessage: '레시피를 준비 중입니다',
  canLeaveNow: '이 페이지를 떠나도 됩니다',
  willNotify: '완료되면 알려드릴게요',
  trackProgress: '오른쪽 상단에서 진행 상황을 확인하세요',
  premiumFaster: 'Premium으로 더 빠른 처리',
  gotIt: '확인',
  preparingYourRecipe: '레시피 준비 중',
} as const;
