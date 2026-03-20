import type { HeroTranslations } from '@/types/translations';

export const hero: HeroTranslations = {
  // SEO metadata (for search engines)
  seoTitle: 'ChefChef — YouTube 食谱的 AI 烹饪助手',

  // Visual display (two-line focused layout)
  visualProblem: 'AI 烹饪助手',
  visualSolution: 'YouTube 食谱专用',

  // Rotating text hero
  mainHeadline: '你的 YouTube 食谱 AI 烹饪助手。',
  subheadlinePrefix: '把任何 YouTube 料理视频变成步骤式烹饪，搭配',
  rotatingPhrases: [
    '语音控制',
    '实时 AI 问答',
    '多语翻译',
  ],

  // Existing fields
  title: 'ChefChef — YouTube 食谱的 AI 烹饪助手',
  subtitle: '把任何 YouTube 料理视频变成步骤式食谱，搭配语音控制、AI 问答和翻译。2000+ 免费食谱。',
  inputPlaceholder: '粘贴 YouTube 链接',
  searchExamples: [
    '粘贴 YouTube 链接...',
    '麻婆豆腐',
    '番茄炒蛋',
    '宫保鸡丁'
  ],
  generateButton: '生成',
  generating: '生成中...',
  startButton: '开始',
  pasteClipboard: '粘贴剪贴板'
} as const;
