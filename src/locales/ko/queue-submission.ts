import type { QueueSubmissionTranslations } from '@/types/translations';

export const queueSubmission: QueueSubmissionTranslations = {
  checkingExisting: '레시피가 이미 존재하는지 확인 중...',
  savingTime: '대기 시간을 절약해 드릴게요',
  processingRequest: '레시피 요청 처리 중',
  processingDescription: '이 유튜브 영상을 자동으로 분석 요청하여 구조화된 레시피를 생성하고 있습니다',
  videoToAnalyze: '분석할 영상',
  submitSuccess: '제출 성공!',
  goodNews: '좋은 소식! 이 레시피는 이미 분석되었습니다',
  redirecting: '이동 중...',
  queuePosition: '대기열 순서',
  estimatedWaitTime: '예상 대기 시간',
  membershipLevel: '멤버십 등급',
  premium: '프리미엄 (~5분)',
  free: '무료 (~30분)',
  notificationReady: '분석이 완료되면 알려드릴게요! 이 페이지를 닫으셔도 됩니다',
  submitFailed: '제출 실패',
  retry: '다시 시도',
  submittingRequest: '분석 요청 제출 중...',
  addingToQueue: '잠시만요, 영상을 처리 대기열에 추가하고 있습니다',
  analysisProcess: '분석 과정',
  analysisDescription: 'AI가 영상 자막을 추출하고 요리 단계를 분석하여 재료 목록과 상세 단계가 포함된 구조화된 레시피를 생성합니다',
  processingTime: '처리 시간',
  processingTimeDescription: '무료 사용자: ~30분\n프리미엄 사용자: ~5분',
  networkError: '네트워크 오류, 다시 시도해 주세요'
} as const;
