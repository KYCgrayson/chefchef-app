import type { DownloadTranslations } from '@/types/translations';

export const download: DownloadTranslations = {
  hero: {
    title: 'ChefChef Mobile App',
    subtitle: 'Experience hands-free cooking with voice control and AI-powered recipe assistance.',
  },
  downloadSection: {
    title: 'Download Now',
    subtitle: 'Get the full cooking experience with voice control and AI assistance.',
    appStoreLabel: 'Download on the',
    appStoreName: 'App Store',
    googlePlayLabel: 'Coming soon on',
    googlePlayName: 'Google Play',
  },
  androidBeta: {
    title: 'Android Early Access',
    joinButton: 'Get Early Access',
    signInButton: 'Sign in to Get Early Access',
    successTitle: 'You\'re on the list!',
    successMessage: 'We\'ll enable your download access shortly and notify you by email.',
    installGuide: '',
    playStoreButton: '',
  },
  features: {
    voiceControl: {
      title: 'Voice Control Navigation',
      description: 'Navigate recipes hands-free with voice commands while cooking',
    },
    aiTranslation: {
      title: 'AI Recipe Translations',
      description: 'Instantly translate any recipe to your preferred language',
    },
    aiAssistant: {
      title: 'AI Cooking Assistant Q&A',
      description: 'Ask questions about techniques, substitutions, and more while cooking',
    },
    priorityProcessing: {
      title: 'Priority Recipe Processing',
      description: 'Get your recipe requests analyzed faster with priority queue access',
    },
  },
} as const;
