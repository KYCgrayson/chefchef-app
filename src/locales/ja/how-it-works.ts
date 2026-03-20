import type { HowItWorksTranslations } from '@/types/translations';

export const howItWorks: HowItWorksTranslations = {
  title: 'YouTube で料理するために必要なすべて',
  subtitle: '',
  description: '動画を見つけてから料理を完成させるまで——ChefChef がすべてのステップをサポートします。',

  steps: {
    step1: {
      title: '作りたいレシピを見つける',
      description: 'YouTube の料理動画を検索、または URL を貼り付け。'
    },
    step2: {
      title: '自分のペースで手順を追う',
      description: 'AI が食材・手順・コツを自動抽出——動画のタイムスタンプと連動。'
    },
    step3: {
      title: 'ハンズフリーで料理、困ったら AI に質問',
      description: '音声操作、リアルタイム Q&A、多言語翻訳——すべてハンズフリー。'
    }
  }
} as const;
