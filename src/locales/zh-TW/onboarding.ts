import type { OnboardingTranslations } from '@/types/translations';

export const onboarding: OnboardingTranslations = {
  // Welcome splash screen (first-time visitors)
  splash: {
    title: '歡迎來到 ChefChef',
    subtitle: '第一次來嗎？快速導覽帶你上手。',
    takeTour: '帶我看看',
    skip: '稍後再說',
  },

  search: {
    title: 'YouTube 變食譜',
    description: '搜尋食譜庫或貼上 YouTube 影片，即刻分析',
  },
  submit: {
    title: '專心下廚，不再暫停影片',
    description: '上一步/下一步按鈕，不必手忙腳亂暫停影片',
  },
  cook: {
    title: '邊煮邊問',
    description: '食材替換、時間掌控、料理技巧，即時解答',
  },
  welcome: {
    title: '他們的影片。你的語言。',
    description: '將全球食譜翻譯成你的語言，把道地風味帶進廚房',
  },
  language: {
    title: '選擇您的語言',
    description: '選擇應用程式介面和食譜內容的偏好語言',
  },
  // Deprecated: Step 5 removed from onboarding flow (kept for old app versions)
  register: {
    title: '開始使用',
    description: '選擇您偏好的語言，打造個人化的烹飪體驗',
  },
  signin: {
    title: '立即免費開始使用 ChefChef',
    description: '註冊即可使用核心功能,第一道菜現在就能煮',
    benefitTitle: '免費解鎖以下功能',
    benefit1: '將 YouTube 影片解析成逐步食譜',
    benefit2: '搜尋並瀏覽大量食譜',
    benefit3: '儲存食譜與烹飪進度',
    termsText: '登入即表示您同意我們的',
    termsLink: '服務條款',
    andText: '和',
    privacyLink: '隱私政策',
  },
  buttons: {
    next: '下一步',
    back: '上一步',
    skip: '跳過',
    getStarted: '建立帳戶',
    maybeLater: '稍後再說',
    signInWithApple: '使用 Apple 登入',
    signInWithGoogle: '使用 Google 登入',
  },
  skipConfirmation: {
    title: '確定要跳過嗎？',
    description: '登入即可免費體驗所有進階功能。',
    benefit1: '免綁信用卡',
    benefit2: '14 天免費試用',
    benefit3: '食譜即時翻譯',
    benefit4: '烹飪問題即時問答',
    benefit5: 'YouTube 影片秒變食譜',
    backToSignIn: '返回登入',
    continueAsGuest: '以訪客身份繼續',
  },
} as const;
