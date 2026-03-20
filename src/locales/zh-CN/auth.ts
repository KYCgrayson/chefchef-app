import type { AuthTranslations } from '@/types/translations';

export const auth: AuthTranslations = {
  userAvatar: '用户头像',
  profile: '个人资料',
  signOut: '登出',
  signingOut: '登出中...',
  signIn: '登录',
  connecting: '连接中...',
  // Signin page
  signinTitle: '登录 ChefChef',
  redirectingToGoogle: '正在重新导向到 Google 登录...',
  backToHome: '返回首页',
} as const;