import type { OnboardingTranslations } from '@/types/translations';

export const onboarding: OnboardingTranslations = {
  // Welcome splash screen (first-time visitors)
  splash: {
    title: 'Welcome to ChefChef',
    subtitle: 'New here? Take a quick tour to get started.',
    takeTour: 'Show Me Around',
    skip: 'Maybe Later',
  },

  search: {
    title: 'Turn YouTube into Recipes',
    description: 'Search our library or paste any YouTube cooking video for instant recipe analysis',
  },
  submit: {
    title: 'Just cook, no more pausing YouTube',
    description: 'Step-by-step with Next/Previous buttons, no more pausing videos',
  },
  cook: {
    title: 'Ask while you cook',
    description: 'Get instant answers on substitutions, timing, techniques',
  },
  welcome: {
    title: 'Their video. Your language.',
    description: 'Translate global recipes into your language and bring authentic flavors to your kitchen',
  },
  language: {
    title: 'Choose Your Language',
    description: 'Select your preferred language for the app interface and recipe content',
  },
  // Deprecated: Step 5 removed from onboarding flow (kept for old app versions)
  register: {
    title: 'Get Started',
    description: 'Choose your preferred language to personalize your cooking experience',
  },
  signin: {
    title: 'Start Using ChefChef for Free Now',
    description: 'Sign up to access core features, cook your first dish right now',
    benefitTitle: 'Unlock These Free Features',
    benefit1: 'Turn YouTube videos into step-by-step recipes',
    benefit2: 'Search and browse thousands of recipes',
    benefit3: 'Save recipes and cooking progress',
    termsText: 'By signing in, you agree to our',
    termsLink: 'Terms of Service',
    andText: 'and',
    privacyLink: 'Privacy Policy',
  },
  buttons: {
    next: 'Next',
    back: 'Back',
    skip: 'Skip',
    getStarted: 'Create Account',
    maybeLater: 'Maybe Later',
    signInWithApple: 'Sign in with Apple',
    signInWithGoogle: 'Sign in with Google',
  },
  skipConfirmation: {
    title: 'Are You Sure?',
    description: 'Sign in to unlock premium features with your free trial.',
    benefit1: 'No credit card needed',
    benefit2: '14-day free trial',
    benefit3: 'Instant recipe translation',
    benefit4: 'Realtime recipe Q&A',
    benefit5: 'Instant YouTube to recipe analysis',
    backToSignIn: 'Back to Sign In',
    continueAsGuest: 'Continue as Guest',
  },
} as const;
