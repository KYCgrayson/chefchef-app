import type { RecipeTranslations } from '@/types/translations';

export const recipe: RecipeTranslations = {
  loading: '正在分析食谱...',
  error: '分析失败，请稍后再试',
  backToHome: '返回首页',
  ingredients: '食材',
  instructions: '制作步骤',
  difficulty: '难度',
  servings: '份量',
  prepTime: '准备时间',
  cookTime: '烹饪时间',
  totalTime: '总时间',
  startCooking: '开始烹饪',
  untitledRecipe: '未命名食谱',
  unknownTime: '未知时间',
  unknownDifficulty: '未知',
  unknownRecipe: '未知食谱',
  seo: {
    tagline: 'YouTube 食谱 AI 烹饪助手',
    seoSuffix: '步骤式食谱，轻松上手',
    descriptionPrefix: '把 YouTube 视频变成 AI 食谱步骤。',
    cookingFlowLabel: '烹饪流程：',
    shareCta: '在 ChefChef 试试步骤食谱！',
  },
} as const;