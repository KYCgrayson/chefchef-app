import type { HowItWorksTranslations } from '@/types/translations';

export const howItWorks: HowItWorksTranslations = {
  title: '跟著 YouTube 做菜，你需要的一切都在這裡',
  subtitle: '',
  description: '從找到喜歡的影片，到真正把菜做出來——ChefChef 幫你搞定每一步。',

  steps: {
    step1: {
      title: '找一道值得做的食譜',
      description: '搜尋 YouTube 料理影片，或貼上任何網址。'
    },
    step2: {
      title: '按照自己的節奏跟著做',
      description: 'AI 自動提取食材、步驟和技巧——與影片時間軸同步。'
    },
    step3: {
      title: '解放雙手，隨時問 AI',
      description: '語音控制、即時問答、多語翻譯——全程免動手。'
    }
  }
} as const;
