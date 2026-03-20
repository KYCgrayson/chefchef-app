import type { HeroTranslations } from '@/types/translations';

export const hero: HeroTranslations = {
  // SEO metadata (for search engines)
  seoTitle: 'ChefChef — AI Cooking Agent for YouTube Recipes | Free',

  // Visual display (two-line focused layout)
  visualProblem: 'AI Cooking Agent',
  visualSolution: 'for YouTube Recipes',

  // Rotating text hero (slide-up animation)
  mainHeadline: 'Your AI Cooking Agent for YouTube recipes.',
  subheadlinePrefix: 'Turn any YouTube cooking video into step-by-step cooking with',
  rotatingPhrases: [
    'voice control',
    'real-time AI Q&A',
    'instant translation',
  ],

  // Existing fields
  title: 'ChefChef — AI Cooking Agent for YouTube Recipes',
  subtitle: 'Turn any YouTube cooking video into step-by-step recipes with voice control, AI Q&A, and translation. 2000+ free recipes.',
  inputPlaceholder: 'Paste YouTube link',
  searchExamples: [
    'Paste YouTube link...',
    'Fried rice',
    'Pasta carbonara',
    'Chicken curry',
    'Mapo tofu'
  ],
  generateButton: 'Generate',
  generating: 'Generating...',
  startButton: 'Start',
  pasteClipboard: 'Paste Clipboard'
} as const;