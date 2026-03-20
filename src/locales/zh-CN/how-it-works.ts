import type { HowItWorksTranslations } from '@/types/translations';

export const howItWorks: HowItWorksTranslations = {
  title: '跟着 YouTube 做菜，你需要的一切都在这里',
  subtitle: '',
  description: '从找到喜欢的视频，到真正把菜做出来——ChefChef 帮你搞定每一步。',

  steps: {
    step1: {
      title: '找一道值得做的食谱',
      description: '搜索 YouTube 料理视频，或粘贴任何网址。'
    },
    step2: {
      title: '按照自己的节奏跟着做',
      description: 'AI 自动提取食材、步骤和技巧——与视频时间轴同步。'
    },
    step3: {
      title: '解放双手，随时问 AI',
      description: '语音控制、实时问答、多语翻译——全程免动手。'
    }
  }
} as const;
