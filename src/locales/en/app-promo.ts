import type { AppPromoTranslations } from '@/types/translations';

export const appPromo: AppPromoTranslations = {
  fab: {
    collapsed: 'Get the App',
    title: 'ChefChef Mobile App',
    subtitle: 'Unlock premium features',
    features: {
      voiceQa: 'Voice Q&A while cooking',
      translation: 'Instant recipe translation',
      perks: 'Redeem level perks',
      unlock: 'Unlock single recipes',
      // PWA features for Android
      quickAccess: 'Quick access from home screen',
      worksOffline: 'Works offline',
      noDownload: 'No download required',
    },
    downloadIos: 'Download on App Store',
    androidSoon: 'Android coming soon',
    scanQr: 'Scan to download',
    close: 'Close',
    // Android PWA specific
    addToHomeScreen: 'Add to Home Screen',
    addToHomeTitle: 'Add to Home Screen',
    addToHomeSubtitle: 'Get the full experience',
    recipeContextMessage: 'Cook with voice guidance in the App',
    // Android beta testing
    androidBetaJoin: 'Join Android Beta',
    androidBetaPlayStore: 'Get it on Google Play (Beta)',
  },
  download: {
    pageTitle: 'Download ChefChef App',
    pageSubtitle: 'Your AI Cooking Agent',
    heroTitle: 'Cook smarter with ChefChef',
    heroSubtitle: 'Voice-controlled cooking, instant translations, and premium features',
    featureVoiceQa: 'Voice Q&A',
    featureVoiceQaDesc: 'Ask questions while cooking, get instant answers',
    featureTranslation: 'Instant Translation',
    featureTranslationDesc: 'Translate any recipe to your language',
    featurePerks: 'Redeem Perks',
    featurePerksDesc: 'Use earned rewards and level perks',
    featureUnlock: 'Unlock Recipes',
    featureUnlockDesc: 'Pay once to unlock individual recipes',
    iosAvailable: 'Available on iOS',
    androidComingSoon: 'Android coming soon',
    scanToDownload: 'Scan to download',
  },
  mobileAppModal: {
    title: 'Cook hands-free on your phone',
    description: 'Voice control & step navigation — cook without staring at the screen',
    benefit1: 'Voice control — ask AI your recipe questions',
    benefit2: 'Auto-follow steps, never lose track',
    benefit3: 'Translate recipes from any language',
    ctaIos: 'Download on App Store',
    ctaAndroidBeta: 'Join Android Beta',
    ctaAndroid: 'Get it on Google Play',
    dismiss: 'Maybe Later',
  },
} as const;
