import type { DownloadTranslations } from '@/types/translations';

export const download: DownloadTranslations = {
  hero: {
    title: 'ChefChef モバイルアプリ',
    subtitle: '音声操作とAIレシピアシスタントでハンズフリー調理を体験。',
  },
  downloadSection: {
    title: '今すぐダウンロード',
    subtitle: '音声操作とAIアシスタントで完全な調理体験を。',
    appStoreLabel: 'ダウンロード',
    appStoreName: 'App Store',
    googlePlayLabel: '近日公開',
    googlePlayName: 'Google Play',
  },
  androidBeta: {
    title: 'Android 先行体験',
    joinButton: '先行体験版をダウンロード',
    signInButton: 'ログインして先行体験版を入手',
    successTitle: '登録完了！',
    successMessage: 'ダウンロード権限を開通次第、メールでお知らせします。',
    installGuide: '',
    playStoreButton: '',
  },
  features: {
    voiceControl: {
      title: '音声コントロールナビ',
      description: '調理中に音声コマンドでハンズフリーでレシピを操作',
    },
    aiTranslation: {
      title: 'AIレシピ翻訳',
      description: 'あらゆるレシピをお好みの言語に即座に翻訳',
    },
    aiAssistant: {
      title: 'AI調理アシスタントQ&A',
      description: '調理中にテクニックや代替材料などについて質問',
    },
    priorityProcessing: {
      title: '優先レシピ処理',
      description: '優先キューアクセスでレシピ分析をより早く取得',
    },
  },
} as const;
