import type { OnboardingTranslations } from '@/types/translations';

export const onboarding: OnboardingTranslations = {
  // Welcome splash screen (first-time visitors)
  splash: {
    title: 'ChefChef에 오신 것을 환영합니다',
    subtitle: '처음이신가요? 빠른 둘러보기로 시작하세요.',
    takeTour: '둘러보기',
    skip: '나중에',
  },

  search: {
    title: 'YouTube를 레시피로',
    description: '라이브러리를 검색하거나 YouTube 영상을 붙여넣어 즉시 분석',
  },
  submit: {
    title: '요리에 집중, 영상 멈추지 마세요',
    description: '이전/다음 버튼으로 영상을 멈추지 않고 요리',
  },
  cook: {
    title: '요리하면서 물어보세요',
    description: '대체 재료, 시간, 기술을 즉시 답변',
  },
  welcome: {
    title: '그들의 영상. 당신의 언어.',
    description: '전 세계 레시피를 당신의 언어로 번역하고 정통 맛을 재현',
  },
  language: {
    title: '언어 선택',
    description: '앱 인터페이스와 레시피 콘텐츠에 사용할 선호 언어를 선택하세요',
  },
  // Deprecated: Step 5 removed from onboarding flow (kept for old app versions)
  register: {
    title: '시작하기',
    description: '선호 언어를 선택하여 맞춤형 요리 경험을 시작하세요',
  },
  signin: {
    title: '지금 무료로 ChefChef 시작하기',
    description: '가입하여 핵심 기능 사용,첫 요리를 지금 바로 만들어보세요',
    benefitTitle: '다음 기능을 무료로 잠금 해제',
    benefit1: 'YouTube 영상을 단계별 레시피로 변환',
    benefit2: '수천 개의 레시피 검색 및 탐색',
    benefit3: '레시피 및 요리 진행 상황 저장',
    termsText: '로그인하면 다음에 동의하게 됩니다:',
    termsLink: '서비스 약관',
    andText: '및',
    privacyLink: '개인정보 처리방침',
  },
  buttons: {
    next: '다음',
    back: '이전',
    skip: '건너뛰기',
    getStarted: '계정 만들기',
    maybeLater: '나중에',
    signInWithApple: 'Apple로 로그인',
    signInWithGoogle: 'Google로 로그인',
  },
  skipConfirmation: {
    title: '정말이세요?',
    description: '무료 체험으로 프리미엄 기능을 잠금 해제하려면 로그인하세요.',
    benefit1: '신용카드 필요 없음',
    benefit2: '14일 무료 체험',
    benefit3: '즉시 레시피 번역',
    benefit4: '실시간 레시피 Q&A',
    benefit5: '즉시 YouTube를 레시피로 분석',
    backToSignIn: '로그인으로 돌아가기',
    continueAsGuest: '게스트로 계속',
  },
} as const;
