import type { CommonTranslations } from '@/types/translations';

export const common: CommonTranslations = {
  // Loading states
  loading: 'Loading...',
  loadingMore: 'Loading more...',
  refreshing: 'Refreshing...',

  // Actions
  save: 'Save',
  cancel: 'Cancel',
  confirm: 'Confirm',
  delete: 'Delete',
  edit: 'Edit',
  share: 'Share',
  copy: 'Copy',
  copyLink: 'Copy Link',
  copied: 'Copied!',
  close: 'Close',
  done: 'Done',
  retry: 'Retry',
  reload: 'Reload',
  ok: 'OK',

  // Errors
  error: 'An error occurred',
  errorOccurred: 'An error occurred',
  tryAgain: 'Try again',
  success: 'Success',
  failed: 'Failed',

  // Search
  searchPlaceholder: 'Search recipes or paste URL',
  searchPlaceholders: [
    'Search recipe',
    'Paste YouTube URL',
    'Mapo tofu',
    'Ramen',
    'Smash burger',
    'Dubai chocolate',
  ],

  // Auth
  loginRequired: 'Login Required',
  pleaseSignIn: 'Please sign in',

  // Generic
  pleaseTryAgain: 'Please try again',

  // Time
  justNow: 'Just now',
  minAgo: '{{count}} min ago',
  hoursAgo: '{{count}} hours ago',
  daysAgo: '{{count}} days ago',

  // Units
  minute: 'minute',
  minutes: 'minutes',
  hour: 'hour',
  hours: 'hours',
  serving: 'serving',
  servings: 'servings',

  // Difficulty
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',

  // Status
  status: 'Status',
  notSet: 'Not Set',

  // Dismissal
  maybeLater: 'Maybe Later',
} as const;
