import type { DownloadTranslations } from '@/types/translations';

export const download: DownloadTranslations = {
  hero: {
    title: 'ChefChef 모바일 앱',
    subtitle: '음성 제어와 AI 레시피 어시스턴트로 핸즈프리 요리를 경험하세요.',
  },
  downloadSection: {
    title: '지금 다운로드',
    subtitle: '음성 제어와 AI 어시스턴트로 완벽한 요리 경험을 즐기세요.',
    appStoreLabel: '다운로드',
    appStoreName: 'App Store',
    googlePlayLabel: '출시 예정',
    googlePlayName: 'Google Play',
  },
  androidBeta: {
    title: 'Android 얼리 액세스',
    joinButton: '얼리 액세스 다운로드',
    signInButton: '로그인하여 얼리 액세스 받기',
    successTitle: '등록 완료!',
    successMessage: '다운로드 권한이 준비되면 이메일로 알려드리겠습니다.',
    installGuide: '',
    playStoreButton: '',
  },
  features: {
    voiceControl: {
      title: '음성 제어 내비게이션',
      description: '요리 중 음성 명령으로 핸즈프리 레시피 탐색',
    },
    aiTranslation: {
      title: 'AI 레시피 번역',
      description: '모든 레시피를 원하는 언어로 즉시 번역',
    },
    aiAssistant: {
      title: 'AI 요리 어시스턴트 Q&A',
      description: '요리 중 기법, 대체 재료 등에 대해 질문하세요',
    },
    priorityProcessing: {
      title: '우선 레시피 처리',
      description: '우선 대기열 액세스로 레시피 분석을 더 빠르게',
    },
  },
} as const;
