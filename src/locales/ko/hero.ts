import type { HeroTranslations } from '@/types/translations';

export const hero: HeroTranslations = {
  // SEO metadata (for search engines)
  seoTitle: 'ChefChef — YouTube 레시피 AI 쿠킹 에이전트',

  // Visual display (two-line focused layout)
  visualProblem: 'AI 쿠킹 에이전트',
  visualSolution: 'YouTube 레시피 전용',

  // Rotating text hero (slide-up animation)
  mainHeadline: 'YouTube 레시피를 위한 AI 쿠킹 에이전트.',
  subheadlinePrefix: '유튜브 요리 영상을 단계별 요리 가이드로 변환.',
  rotatingPhrases: [
    '음성 제어',
    '실시간 AI Q&A',
    '다국어 번역',
  ],

  // Existing fields
  title: 'ChefChef — YouTube 레시피 AI 쿠킹 에이전트',
  subtitle: '유튜브 요리 영상을 단계별 레시피로 변환. 음성 제어, AI Q&A, 번역 지원. 2000개 이상 무료 레시피.',
  inputPlaceholder: '유튜브 링크 붙여넣기',
  searchExamples: [
    '유튜브 링크 붙여넣기...',
    '볶음밥',
    '까르보나라',
    '치킨 카레',
    '마파두부'
  ],
  generateButton: '생성',
  generating: '생성 중...',
  startButton: '시작',
  pasteClipboard: '클립보드에서 붙여넣기'
} as const;
