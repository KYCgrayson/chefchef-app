import type { HeroTranslations } from '@/types/translations';

export const hero: HeroTranslations = {
  // SEO metadata (for search engines)
  seoTitle: 'ChefChef — YouTube レシピの AI クッキングエージェント',

  // Visual display (two-line focused layout)
  visualProblem: 'AI クッキングエージェント',
  visualSolution: 'YouTube レシピ専用',

  // Rotating text hero
  mainHeadline: 'YouTube レシピの AI クッキングエージェント。',
  subheadlinePrefix: 'YouTube の料理動画をステップ式の料理体験に変換。搭載機能：',
  rotatingPhrases: [
    '音声操作',
    'リアルタイム AI Q&A',
    '多言語翻訳',
  ],

  // Existing fields
  title: 'ChefChef — YouTube レシピの AI クッキングエージェント',
  subtitle: 'YouTube の料理動画をステップ式レシピに変換。音声操作、AI Q&A、翻訳対応。2000以上の無料レシピ。',
  inputPlaceholder: 'YouTube リンクを貼り付け',
  searchExamples: [
    'YouTube リンクを貼り付け...',
    'カレーライス',
    'から揚げ',
    '親子丼',
    'マーボー豆腐'
  ],
  generateButton: '生成',
  generating: '生成中...',
  startButton: '開始',
  pasteClipboard: 'クリップボードを貼り付け'
} as const;
