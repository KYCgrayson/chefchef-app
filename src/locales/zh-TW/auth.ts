import type { AuthTranslations } from '@/types/translations';

export const auth: AuthTranslations = {
  userAvatar: '用戶頭像',
  profile: '個人資料',
  signOut: '登出',
  signingOut: '登出中...',
  signIn: '登入',
  connecting: '連接中...',
  // Signin page
  signinTitle: '登入 ChefChef',
  redirectingToGoogle: '正在重新導向到 Google 登入...',
  backToHome: '返回首頁',
} as const;