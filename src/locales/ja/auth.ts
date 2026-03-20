import type { AuthTranslations } from '@/types/translations';

export const auth: AuthTranslations = {
  userAvatar: 'ユーザーアバター',
  profile: 'プロフィール',
  signOut: 'サインアウト',
  signingOut: 'サインアウト中...',
  signIn: 'サインイン',
  connecting: '接続中...',
  // Signin page
  signinTitle: 'ChefChef にサインイン',
  redirectingToGoogle: 'Google サインインにリダイレクト中...',
  backToHome: 'ホームに戻る',
} as const;