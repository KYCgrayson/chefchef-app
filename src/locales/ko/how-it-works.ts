import type { HowItWorksTranslations } from '@/types/translations';

export const howItWorks: HowItWorksTranslations = {
  title: 'YouTube로 요리하는 데 필요한 모든 것',
  subtitle: '',
  description: '영상을 찾는 것부터 요리를 완성하는 것까지 — ChefChef가 모든 단계를 도와드립니다.',

  steps: {
    step1: {
      title: '만들 가치 있는 레시피 찾기',
      description: 'YouTube 요리 영상 검색 또는 URL 붙여넣기.'
    },
    step2: {
      title: '내 속도로 단계를 따라가기',
      description: 'AI가 재료, 단계, 팁을 자동 추출 — 영상 타임스탬프와 동기화.'
    },
    step3: {
      title: '핸즈프리로 요리, 막히면 AI에게 질문',
      description: '음성 제어, 실시간 Q&A, 다국어 번역 — 모두 핸즈프리.'
    }
  }
} as const;
