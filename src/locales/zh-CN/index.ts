import type { TranslationSchema } from '@/types/translations';
import { navigation } from './navigation';
import { hero } from './hero';
import { howItWorks } from './how-it-works';
import { footer } from './footer';
import { recipe } from './recipe';
import { common } from './common';
import { auth } from './auth';
import { queueSubmission } from './queue-submission';
import { recipeLibrary } from './recipe-library';
import { recipeDetail } from './recipe-detail';
import { contact } from './contact';
import { profile } from './profile';
import { onboarding } from './onboarding';
import { authComplete } from './auth-complete';
import { installBanner } from './install-banner';
import { appPromo } from './app-promo';
import { faq } from './faq';
import { download } from './download';
import { creators } from './creators';
import { processingQueue } from './processing-queue';
import { recipeCta } from './recipe-cta';
import { featuredRecipes } from './featured-recipes';
import { loginPrompt } from './login-prompt';
import { about } from './about';

export const zhCN: TranslationSchema = {
  nav: navigation,
  navigation,
  hero,
  howItWorks,
  footer,
  recipe,
  common,
  auth,
  queueSubmission,
  recipeLibrary,
  recipeDetail,
  contact,
  profile,
  onboarding,
  authComplete,
  installBanner,
  appPromo,
  faq,
  download,
  creators,
  recipeCta,
  featuredRecipes,
  processingQueue,
  loginPrompt,
  about,
} as const;