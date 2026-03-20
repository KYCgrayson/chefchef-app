import type { OnboardingTranslations } from '@/types/translations';

export const onboarding: OnboardingTranslations = {
  // Welcome splash screen (first-time visitors)
  splash: {
    title: 'ChefChef へようこそ',
    subtitle: '初めてですか？クイックツアーで始めましょう。',
    takeTour: '案内して',
    skip: 'また後で',
  },

  search: {
    title: 'YouTube を レシピに',
    description: 'ライブラリを検索するか、YouTube 動画を貼り付けて即座に分析',
  },
  submit: {
    title: 'もう動画を止めない',
    description: '次へ/前へボタンで、動画を止めずに料理',
  },
  cook: {
    title: '料理しながら質問',
    description: '代用食材、タイミング、コツを即座に回答',
  },
  welcome: {
    title: '彼らの動画。あなたの言語。',
    description: '世界中のレシピをあなたの言語に翻訳し、本場の味を再現',
  },
  language: {
    title: '言語を選択',
    description: 'アプリのインターフェースとレシピコンテンツの言語を選択してください',
  },
  // Deprecated: Step 5 removed from onboarding flow (kept for old app versions)
  register: {
    title: '始めましょう',
    description: 'お好みの言語を選択して、パーソナライズされた料理体験をお楽しみください',
  },
  signin: {
    title: 'ChefChef を今すぐ無料で始める',
    description: '登録してコア機能にアクセス、最初の料理を今すぐ作れます',
    benefitTitle: '以下の機能を無料で解放',
    benefit1: 'YouTube 動画をステップバイステップのレシピに変換',
    benefit2: '数千のレシピを検索・閲覧',
    benefit3: 'レシピと調理進行状況を保存',
    termsText: 'ログインすることで、',
    termsLink: '利用規約',
    andText: 'と',
    privacyLink: 'プライバシーポリシー',
  },
  buttons: {
    next: '次へ',
    back: '戻る',
    skip: 'スキップ',
    getStarted: 'アカウント作成',
    maybeLater: '後で',
    signInWithApple: 'Apple でサインイン',
    signInWithGoogle: 'Google でサインイン',
  },
  skipConfirmation: {
    title: '本当にスキップしますか？',
    description: 'ログインするだけで、プレミアム機能を無料でお試しいただけます。',
    benefit1: 'クレジットカード登録不要',
    benefit2: '14日間の無料トライアル',
    benefit3: 'レシピをすぐに翻訳',
    benefit4: '料理中の疑問にすぐ回答',
    benefit5: 'YouTube動画からレシピを自動作成',
    backToSignIn: 'ログインに戻る',
    continueAsGuest: 'ゲストとして続ける',
  },
} as const;
