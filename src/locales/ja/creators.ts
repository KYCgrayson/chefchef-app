import type { CreatorsTranslations } from '@/types/translations';

export const creators: CreatorsTranslations = {
  // Homepage carousel
  featuredTitle: 'YouTubeチャンネルで探す',
  featuredSubtitle: 'お気に入りの料理チャンネルのレシピを発見',
  viewAllChannels: 'すべてのチャンネルを見る',

  // Homepage subcategories
  hiddenGems: '注目の新星',
  hiddenGemsSubtitle: 'フォロワー30万人未満の注目チャンネル',
  recentlyUpdated: '最近更新',
  recentlyUpdatedSubtitle: '7日以内に新レシピ',
  mostFollowers: 'レシピ最多',
  mostFollowersSubtitle: 'レシピ数の多いチャンネル',

  // Creators list page
  listTitle: 'YouTubeチャンネル',
  listDescription: '400以上のYouTube料理チャンネルを探索',
  searchPlaceholder: 'チャンネル名を検索...',
  filterLanguage: '言語',
  filterAllLanguages: 'すべての言語',
  sortBy: '並び替え',
  sortRecipeCount: 'レシピ数',
  sortSubscribers: '登録者数',
  sortNewest: '新着順',

  // Creator card
  subscribers: '人のフォロワー',
  subscribersShort: 'フォロワー',
  recipes: 'レシピ',
  recipesCount: '{count}件のレシピ',
  searchRecipes: 'レシピを検索',

  // Creator detail page
  backToCreators: 'チャンネル一覧に戻る',
  videos: '本の動画',
  onChefChef: 'ChefChefで',
  totalViews: '総再生回数',
  mostPopular: '人気レシピ',
  latestRecipes: '最新レシピ',
  viewAllRecipes: 'すべての{count}件のレシピを見る',
  showLessRecipes: '閉じる',
  viewOnYouTube: 'YouTubeで視聴',
  subscribeOnYouTube: 'YouTubeで登録',
  analyzeNewVideos: 'このチャンネルの新着動画を分析',
  discoverMoreRecipes: 'もっとレシピを発見',
  newVideosToAnalyze: '分析する新着動画',
  showAllRecipes: 'すべての{count}件のレシピを表示 →',
  disclaimerTooltip: 'すべてのレシピ、サムネイル、クリエイターのアバターは原作者に帰属します。ChefChefはAI技術を使用して、料理体験を向上させます。',

  // ChefChef Summary & Stats
  chefchefSummary: 'ChefChef 紹介',
  chefchefStats: 'ChefChef 統計',
  mainStyle: 'メインスタイル',
  avgTime: '平均時間',
  avgSteps: '平均ステップ',
  minutes: '分',
  steps: 'ステップ',
  mixedStyle: '多様なスタイル',
  youtubeChannelInfo: 'YouTubeチャンネル情報（公開情報）',
  allRecipes: 'すべてのレシピ',
  expandDescription: '説明を表示',
  collapseDescription: '説明を非表示',
  summaryTemplate: {
    intro: '{channelName} は ChefChef で {recipeCount} 件のレシピを公開しています。',
    cuisine: '{topCuisine}料理を専門としています。',
    cuisineMixed: 'さまざまな料理スタイルを取り扱っています。',
    difficulty: {
      mostlyEasy: 'ほとんどのレシピは初心者向けです。',
      mostlyMedium: '中級者向けの難易度で、家庭料理に最適です。',
      mostlyHard: '経験豊富な料理人向けの上級レシピです。',
      mixed: '初心者から上級者まで、幅広い難易度のレシピがあります。',
    },
    time: '平均調理時間は {avgTime} 分、1レシピあたり平均 {avgSteps} ステップです。',
  },

  // Creators list page disclaimer
  sortingDisclaimer: 'YouTubeの公開データに基づいて並び替え',

  // Disclaimer
  disclaimer: 'ChefChefはこのクリエイターおよびYouTubeとは提携していません。コンテンツは公開データから取得しています。',
  disclaimerShort: 'YouTube公開データ。ChefChefはクリエイターおよびYouTubeと提携・推奨関係なし',
  requestRemoval: 'コンテンツ削除をリクエスト',

  // Empty states
  noCreatorsFound: '条件に合うチャンネルが見つかりません',
  noRecipesYet: 'このチャンネルのレシピはまだありません',

  // SEO
  seoTitle: 'YouTubeチャンネル | ChefChef',
  seoDescription: '中国語、日本語、韓国語、英語など、400以上のYouTube料理チャンネルのレシピを探索。',
  creatorSeoTitle: '{name}のレシピ | ChefChef',
  creatorSeoDescription: 'ChefChefで{name}の{count}件のレシピを探索。YouTube料理動画をステップバイステップのレシピに変換。',
};
