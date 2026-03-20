import type { RecipeTranslations } from '@/types/translations';

export const recipe: RecipeTranslations = {
  loading: '레시피 분석 중...',
  error: '분석 실패, 나중에 다시 시도해 주세요',
  backToHome: '홈으로 돌아가기',
  ingredients: '재료',
  instructions: '조리 방법',
  difficulty: '난이도',
  servings: '인분',
  prepTime: '준비 시간',
  cookTime: '조리 시간',
  totalTime: '총 소요 시간',
  startCooking: '요리 시작',
  untitledRecipe: '제목 없는 레시피',
  unknownTime: '시간 미정',
  unknownDifficulty: '미정',
  unknownRecipe: '알 수 없는 레시피',
  seo: {
    tagline: 'YouTube 레시피 AI 쿠킹 에이전트',
    seoSuffix: '단계별 레시피, 쉽게 따라하기',
    descriptionPrefix: '유튜브 영상을 AI 레시피로 변환.',
    cookingFlowLabel: '조리 순서:',
    shareCta: 'ChefChef에서 레시피 확인!',
  },
} as const;
