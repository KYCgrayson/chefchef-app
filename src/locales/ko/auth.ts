import type { AuthTranslations } from '@/types/translations';

export const auth: AuthTranslations = {
  userAvatar: '사용자 아바타',
  profile: '프로필',
  signOut: '로그아웃',
  signingOut: '로그아웃 중...',
  signIn: '로그인',
  connecting: '연결 중...',
  // Signin page
  signinTitle: 'ChefChef 로그인',
  redirectingToGoogle: 'Google 로그인으로 이동 중...',
  backToHome: '홈으로 돌아가기',
} as const;
