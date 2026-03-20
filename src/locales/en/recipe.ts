import type { RecipeTranslations } from '@/types/translations';

export const recipe: RecipeTranslations = {
  loading: 'Analyzing recipe...',
  error: 'Analysis failed, please try again later',
  backToHome: 'Back to Home',
  ingredients: 'Ingredients',
  instructions: 'Instructions',
  difficulty: 'Difficulty',
  servings: 'Servings',
  prepTime: 'Prep Time',
  cookTime: 'Cook Time',
  totalTime: 'Total Time',
  startCooking: 'Start Cooking',
  untitledRecipe: 'Untitled Recipe',
  unknownTime: 'Unknown Time',
  unknownDifficulty: 'Unknown',
  unknownRecipe: 'Unknown Recipe',
  seo: {
    tagline: 'AI Cooking Agent for YouTube Recipes',
    seoSuffix: 'Step-by-Step Recipe, Easy to Follow',
    descriptionPrefix: 'Turn YouTube videos into step-by-step AI recipes.',
    cookingFlowLabel: 'Cooking flow:',
    shareCta: 'Try it on ChefChef with step-by-step recipe!',
  },
} as const;