import type { OnboardingTranslations } from '@/types/translations';

export const onboarding: OnboardingTranslations = {
  // Welcome splash screen (first-time visitors)
  splash: {
    title: '欢迎来到 ChefChef',
    subtitle: '第一次来吗？快速导览带你上手。',
    takeTour: '带我看看',
    skip: '稍后再说',
  },

  search: {
    title: 'YouTube 变食谱',
    description: '搜索食谱库或粘贴 YouTube 视频，即刻分析',
  },
  submit: {
    title: '专心下厨，不再暂停视频',
    description: '上一步/下一步按钮，不必手忙脚乱暂停视频',
  },
  cook: {
    title: '边煮边问',
    description: '食材替换、时间掌控、料理技巧，即时解答',
  },
  welcome: {
    title: '他们的视频。你的语言。',
    description: '将全球食谱翻译成你的语言，把地道风味带进厨房',
  },
  language: {
    title: '选择您的语言',
    description: '选择应用界面和食谱内容的首选语言',
  },
  // Deprecated: Step 5 removed from onboarding flow (kept for old app versions)
  register: {
    title: '开始使用',
    description: '选择您偏好的语言，打造个性化的烹饪体验',
  },
  signin: {
    title: '立即免费开始使用 ChefChef',
    description: '注册即可使用核心功能,第一道菜现在就能煮',
    benefitTitle: '免费解锁以下功能',
    benefit1: '将 YouTube 视频解析成逐步食谱',
    benefit2: '搜索并浏览大量食谱',
    benefit3: '保存食谱与烹饪进度',
    termsText: '登录即表示您同意我们的',
    termsLink: '服务条款',
    andText: '和',
    privacyLink: '隐私政策',
  },
  buttons: {
    next: '下一步',
    back: '上一步',
    skip: '跳过',
    getStarted: '创建账户',
    maybeLater: '稍后再说',
    signInWithApple: '使用 Apple 登录',
    signInWithGoogle: '使用 Google 登录',
  },
  skipConfirmation: {
    title: '确定要跳过吗？',
    description: '登录即可免费体验所有高级功能。',
    benefit1: '免绑信用卡',
    benefit2: '14 天免费试用',
    benefit3: '食谱即时翻译',
    benefit4: '烹饪问题即时问答',
    benefit5: 'YouTube 视频秒变食谱',
    backToSignIn: '返回登录',
    continueAsGuest: '以访客身份继续',
  },
} as const;
