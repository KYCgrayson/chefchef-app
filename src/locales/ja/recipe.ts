import type { RecipeTranslations } from '@/types/translations';

export const recipe: RecipeTranslations = {
  loading: 'レシピを分析中...',
  error: '分析に失敗しました。しばらくしてから再試行してください',
  backToHome: 'ホームに戻る',
  ingredients: '材料',
  instructions: '作り方',
  difficulty: '難易度',
  servings: '人数',
  prepTime: '準備時間',
  cookTime: '調理時間',
  totalTime: '合計時間',
  startCooking: '料理開始',
  untitledRecipe: '無題のレシピ',
  unknownTime: '不明な時間',
  unknownDifficulty: '不明',
  unknownRecipe: '不明なレシピ',
  seo: {
    tagline: 'YouTube レシピ AI クッキングエージェント',
    seoSuffix: 'ステップバイステップレシピ',
    descriptionPrefix: 'YouTube動画をAIレシピに変換。',
    cookingFlowLabel: '調理手順：',
    shareCta: 'ChefChefでレシピを見る！',
  },
} as const;