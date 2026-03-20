import type { AuthCompleteTranslations } from '@/types/translations';

export const authComplete: AuthCompleteTranslations = {
  // Header
  welcome: 'Welcome to ChefChef!',
  subtitle: "Let's set up your preferences",

  // User info
  connected: 'Connected with Google',
  connectedApple: 'Connected with Apple',

  // Preferences
  language: 'Preferred Language',
  region: 'Your Region',
  regionHint: 'for recipe recommendations',
  selectRegion: 'Select your region...',

  // Marketing consent
  marketingConsent: {
    title: 'Exclusive perks & updates',
    description: 'Get exclusive discounts, free credits, early access, plus surveys, blog posts, and product updates. Unsubscribe anytime.',
  },

  // Premium trial
  // [Apple Review 3.1.1] Trial removed from web - handled via App Store on mobile
  trialTitle: '14-Day Premium Trial',
  trialUsedTitle: 'Trial Already Used',
  trialUsedSubtitle: 'You can subscribe to Premium anytime',
  oneTrialOnly: 'Each account gets one free trial',
  benefits: {
    voiceControl: 'Voice control while cooking',
    translations: 'Recipes in your language',
    voiceQA: 'Real-time voice Q&A',
    adFree: 'Ad-free experience',
    priority: 'Priority recipe processing',
  },

  // Actions
  startTrial: 'Start Free Trial',
  activating: 'Activating...',
  continueAsFree: 'Continue',
  continue: 'Continue',
  saving: 'Saving...',

  // Browser language mismatch warning
  browserLanguageHint: 'Your browser language is',
  switchTo: 'Switch to',

  // Validation
  regionRequired: 'Please select your region to continue',

  // Success messages
  trialStarted: 'Premium Trial Started!',
  trialMessage: 'Enjoy 14 days of premium features',
  setupComplete: 'Setup Complete!',
  freeMessage: 'Try searching for your favorite YouTube cooking channel!',
} as const;
