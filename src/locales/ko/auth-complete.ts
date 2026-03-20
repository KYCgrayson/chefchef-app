import type { AuthCompleteTranslations } from '@/types/translations';

export const authComplete: AuthCompleteTranslations = {
  // Header
  welcome: 'ChefChef에 오신 것을 환영합니다!',
  subtitle: '선호 설정을 해볼까요',

  // User info
  connected: 'Google로 연결됨',
  connectedApple: 'Apple로 연결됨',

  // Preferences
  language: '선호 언어',
  region: '지역',
  regionHint: '레시피 추천용',
  selectRegion: '지역을 선택하세요...',

  // Marketing consent
  marketingConsent: {
    title: '독점 혜택 및 업데이트',
    description: '독점 할인, 무료 크레딧, 조기 액세스와 설문조사, 블로그 게시물, 제품 업데이트를 받으세요. 언제든 구독 취소 가능.',
  },

  // Premium trial
  // [Apple Review 3.1.1] Trial removed from web - handled via App Store on mobile
  trialTitle: '14일 프리미엄 체험',
  trialUsedTitle: '체험 이미 사용됨',
  trialUsedSubtitle: '언제든 프리미엄을 구독할 수 있습니다',
  oneTrialOnly: '계정당 한 번의 무료 체험',
  benefits: {
    voiceControl: '요리 중 음성 조작',
    translations: '내 언어로 레시피',
    voiceQA: '실시간 음성 Q&A',
    adFree: '광고 없는 경험',
    priority: '우선 레시피 처리',
  },

  // Actions
  startTrial: '무료 체험 시작',
  activating: '활성화 중...',
  continueAsFree: '계속하기',
  continue: '계속하기',
  saving: '저장 중...',

  // Browser language mismatch warning
  browserLanguageHint: '브라우저 언어:',
  switchTo: '다음으로 전환:',

  // Validation
  regionRequired: '계속하려면 지역을 선택해 주세요',

  // Success messages
  trialStarted: '프리미엄 체험 시작!',
  trialMessage: '14일간 프리미엄 기능을 즐기세요',
  setupComplete: '설정 완료!',
  freeMessage: '좋아하는 YouTube 요리 채널을 검색해 보세요!',
} as const;
