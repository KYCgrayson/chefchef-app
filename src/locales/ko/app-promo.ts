import type { AppPromoTranslations } from '@/types/translations';

export const appPromo: AppPromoTranslations = {
  fab: {
    collapsed: '앱 다운로드',
    title: 'ChefChef 모바일 앱',
    subtitle: '프리미엄 기능 잠금 해제',
    features: {
      voiceQa: '요리 중 음성 Q&A',
      translation: '즉시 레시피 번역',
      perks: '레벨 특전 받기',
      unlock: '개별 레시피 잠금 해제',
      // PWA features for Android
      quickAccess: '홈 화면에서 빠른 접근',
      worksOffline: '오프라인에서도 작동',
      noDownload: '다운로드 필요 없음',
    },
    downloadIos: 'App Store에서 다운로드',
    androidSoon: 'Android 곧 출시',
    scanQr: 'QR 코드를 스캔하세요',
    close: '닫기',
    // Android PWA specific
    addToHomeScreen: '홈 화면에 추가',
    addToHomeTitle: '홈 화면에 추가',
    addToHomeSubtitle: '완전한 경험을 즐기세요',
    recipeContextMessage: '앱에서 음성 안내로 요리하기',
    // Android beta testing
    androidBetaJoin: 'Android 베타 참여',
    androidBetaPlayStore: 'Google Play에서 받기 (베타)',
  },
  download: {
    pageTitle: 'ChefChef 앱 다운로드',
    pageSubtitle: 'YouTube 레시피 AI 쿠킹 에이전트',
    heroTitle: 'ChefChef와 스마트하게 요리하세요',
    heroSubtitle: '음성 조작 요리, 즉시 번역, 프리미엄 기능',
    featureVoiceQa: '음성 Q&A',
    featureVoiceQaDesc: '요리하면서 질문하고 즉시 답변받기',
    featureTranslation: '즉시 번역',
    featureTranslationDesc: '모든 레시피를 내 언어로 번역',
    featurePerks: '특전 받기',
    featurePerksDesc: '획득한 보상과 레벨 특전 사용',
    featureUnlock: '레시피 잠금 해제',
    featureUnlockDesc: '한 번 결제로 개별 레시피 잠금 해제',
    iosAvailable: 'iOS에서 사용 가능',
    androidComingSoon: 'Android 곧 출시',
    scanToDownload: '스캔하여 다운로드',
  },
  mobileAppModal: {
    title: '스마트폰으로 더 편하게 요리하세요',
    description: '음성 제어와 단계 내비게이션 — 화면을 계속 보지 않아도 됩니다',
    benefit1: '음성 제어 — AI 레시피에 무엇이든 질문',
    benefit2: '단계 자동 추적, 놓칠 걱정 없음',
    benefit3: '모든 언어의 레시피를 번역',
    ctaIos: 'App Store에서 다운로드',
    ctaAndroidBeta: 'Android 베타 참여',
    ctaAndroid: 'Google Play에서 다운로드',
    dismiss: '나중에',
  },
} as const;
