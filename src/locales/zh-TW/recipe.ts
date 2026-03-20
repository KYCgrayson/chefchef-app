import type { RecipeTranslations } from '@/types/translations';

export const recipe: RecipeTranslations = {
  loading: '正在分析食譜...',
  error: '分析失敗，請稍後再試',
  backToHome: '返回首頁',
  ingredients: '食材',
  instructions: '製作步驟',
  difficulty: '難度',
  servings: '份量',
  prepTime: '準備時間',
  cookTime: '烹飪時間',
  totalTime: '總時間',
  startCooking: '開始烹飪',
  untitledRecipe: '未命名食譜',
  unknownTime: '未知時間',
  unknownDifficulty: '未知',
  unknownRecipe: '未知食譜',
  seo: {
    tagline: 'YouTube 食譜 AI 烹飪助手',
    seoSuffix: '步驟式食譜，輕鬆上手',
    descriptionPrefix: '把 YouTube 影片變成 AI 食譜步驟。',
    cookingFlowLabel: '烹飪流程：',
    shareCta: '在 ChefChef 試試步驟食譜！',
  },
} as const;