import type { HowItWorksTranslations } from '@/types/translations';

export const howItWorks: HowItWorksTranslations = {
  title: 'Everything you need to cook from YouTube',
  subtitle: '',
  description: 'From finding the right video to finishing the dish — ChefChef handles every step.',

  steps: {
    step1: {
      title: 'Find a recipe worth cooking',
      description: 'Search YouTube cooking videos or paste any URL.'
    },
    step2: {
      title: 'Follow clear steps at your own pace',
      description: 'AI extracts ingredients, steps, and tips — synced with video timestamps.'
    },
    step3: {
      title: 'Cook hands-free, ask AI when stuck',
      description: 'Voice control, real-time Q&A, and instant translation — all hands-free.'
    }
  }
} as const;
