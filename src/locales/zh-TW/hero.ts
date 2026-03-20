import type { HeroTranslations } from '@/types/translations';

export const hero: HeroTranslations = {
  // SEO metadata (for search engines)
  seoTitle: 'ChefChef — YouTube 食譜的 AI 烹飪助手',

  // Visual display (two-line focused layout)
  visualProblem: 'AI 烹飪助手',
  visualSolution: 'YouTube 食譜專用',

  // Rotating text hero
  mainHeadline: '你的 YouTube 食譜 AI 烹飪助手。',
  subheadlinePrefix: '把任何 YouTube 料理影片變成步驟式烹飪，搭配',
  rotatingPhrases: [
    '語音控制',
    '即時 AI 問答',
    '多語翻譯',
  ],

  // Existing fields
  title: 'ChefChef — YouTube 食譜的 AI 烹飪助手',
  subtitle: '把任何 YouTube 料理影片變成步驟式食譜，搭配語音控制、AI 問答和翻譯。2000+ 免費食譜。',
  inputPlaceholder: '貼上 YouTube 連結',
  searchExamples: [
    '貼上 YouTube 連結...',
    '麻婆豆腐',
    '番茄炒蛋',
    '三杯雞'
  ],
  generateButton: '生成',
  generating: '生成中...',
  startButton: '開始',
  pasteClipboard: '貼上剪貼簿'
} as const;
