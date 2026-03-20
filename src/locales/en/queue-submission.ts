import type { QueueSubmissionTranslations } from '@/types/translations';

export const queueSubmission: QueueSubmissionTranslations = {
  checkingExisting: 'Checking if recipe already exists...',
  savingTime: 'Saving your waiting time',
  processingRequest: 'Processing Your Recipe Request',
  processingDescription: 'We have automatically submitted this YouTube video for analysis and are generating a structured recipe for you',
  videoToAnalyze: '📹 Video to Analyze',
  submitSuccess: 'Submission Successful!',
  goodNews: '🎉 Great news! This recipe has already been analyzed',
  redirecting: 'Redirecting you...',
  queuePosition: 'Queue Position',
  estimatedWaitTime: 'Estimated Wait Time',
  membershipLevel: 'Membership Level',
  premium: '⭐ Premium (~5 min)',
  free: '🥄 Free (~30 min)',
  notificationReady: '✨ We will notify you when analysis is complete! You can close this page',
  submitFailed: 'Submission Failed',
  retry: 'Retry',
  submittingRequest: 'Submitting Analysis Request...',
  addingToQueue: 'Please wait, we are adding your video to the processing queue',
  analysisProcess: 'Analysis Process',
  analysisDescription: 'Our AI extracts video subtitles, analyzes cooking steps and generates structured recipes with ingredient lists and detailed steps',
  processingTime: 'Processing Time',
  processingTimeDescription: 'Free users: ~30 minutes\nPremium users: ~5 minutes',
  networkError: 'Network error, please try again'
} as const;