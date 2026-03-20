import type { AuthCompleteTranslations } from '@/types/translations';

export const authComplete: AuthCompleteTranslations = {
  // Header
  welcome: 'ChefChef へようこそ！',
  subtitle: '設定を行いましょう',

  // User info
  connected: 'Google アカウントと連携済み',
  connectedApple: 'Apple アカウントと連携済み',

  // Preferences
  language: '言語設定',
  region: 'お住まいの地域',
  regionHint: 'レシピのおすすめに使用',
  selectRegion: '地域を選択...',

  // Marketing consent
  marketingConsent: {
    title: '限定特典＆最新情報',
    description: '限定割引、無料クレジット、先行アクセスに加え、アンケート、ブログ記事、製品アップデートをお届けします。いつでも配信停止可能。',
  },

  // Premium trial
  // [Apple Review 3.1.1] Trial removed from web - handled via App Store on mobile
  trialTitle: '14日間 Premium 無料体験',
  trialUsedTitle: '体験済み',
  trialUsedSubtitle: 'プレミアムはいつでも購読できます',
  oneTrialOnly: '無料体験は各アカウント1回限りです',
  benefits: {
    voiceControl: '調理中の音声操作',
    translations: 'お好みの言語でレシピを表示',
    voiceQA: 'リアルタイム音声Q&A',
    adFree: '広告なしの体験',
    priority: 'レシピ分析の優先処理',
  },

  // Actions
  startTrial: '無料体験を開始',
  activating: '有効化中...',
  continueAsFree: '続行',
  continue: '続行',
  saving: '保存中...',

  // Browser language mismatch warning
  browserLanguageHint: 'ブラウザの言語は',
  switchTo: 'に切り替える',

  // Validation
  regionRequired: '続行するには地域を選択してください',

  // Success messages
  trialStarted: 'Premium 体験を開始しました！',
  trialMessage: '14日間の Premium 機能をお楽しみください',
  setupComplete: '設定完了！',
  freeMessage: 'お気に入りの YouTube 料理チャンネルを検索してみましょう！',
} as const;
