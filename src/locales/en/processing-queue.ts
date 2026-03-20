import type { ProcessingQueueTranslations } from '@/types/translations';

export const processingQueue: ProcessingQueueTranslations = {
  // Badge & Panel
  title: 'Cooking in Progress',
  badgeLabel: 'Processing tasks',
  tasksUnit: 'recipes',
  noTasks: 'No tasks in progress',
  viewRecipe: 'View',
  adminNotified: 'Admin notified to investigate',
  premiumHint: 'Upgrade to Premium for priority processing',

  // Stages (cooking-themed)
  stages: {
    preparing: 'Prepping ingredients',
    cooking: 'Heating up',
    seasoning: 'Adding seasoning',
    plating: 'Plating up',
    retrying: 'Hmm, something\'s off. Trying again...',
    served: 'Ready to serve!',
    failed: 'Oops, this one didn\'t turn out right',
  },

  // Submission Success Modal
  submitSuccessTitle: 'Submitted!',
  submitSuccessMessage: 'Your recipe is being prepared',
  canLeaveNow: 'You can leave this page',
  willNotify: 'We\'ll notify you when it\'s ready',
  trackProgress: 'Track progress in the top right',
  premiumFaster: 'Upgrade to Premium for faster processing',
  gotIt: 'Got it',
  preparingYourRecipe: 'Preparing your recipe',
} as const;
