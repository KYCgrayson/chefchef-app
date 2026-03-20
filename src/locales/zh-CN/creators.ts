import type { CreatorsTranslations } from '@/types/translations';

export const creators: CreatorsTranslations = {
  // Homepage carousel
  featuredTitle: '按 YouTube 频道浏览',
  featuredSubtitle: '探索你喜爱的料理频道的食谱',
  viewAllChannels: '查看所有频道',

  // Homepage subcategories
  hiddenGems: '新星崛起',
  hiddenGemsSubtitle: '关注数不到 30 万的潜力新星',
  recentlyUpdated: '最近更新',
  recentlyUpdatedSubtitle: '7 天内有新食谱',
  mostFollowers: '最多食谱',
  mostFollowersSubtitle: '食谱数量最多的频道',

  // Creators list page
  listTitle: 'YouTube 频道',
  listDescription: '探索 400+ 位 YouTube 料理频道',
  searchPlaceholder: '搜索频道名称...',
  filterLanguage: '语言',
  filterAllLanguages: '所有语言',
  sortBy: '排序',
  sortRecipeCount: '食谱数量',
  sortSubscribers: '订阅数',
  sortNewest: '最新加入',

  // Creator card
  subscribers: '位关注者',
  subscribersShort: '关注',
  recipes: '食谱',
  recipesCount: '{count} 份食谱',
  searchRecipes: '搜索食谱',

  // Creator detail page
  backToCreators: '返回频道列表',
  videos: '支视频',
  onChefChef: '在 ChefChef 上',
  totalViews: '总浏览次数',
  mostPopular: '最受欢迎',
  latestRecipes: '最新食谱',
  viewAllRecipes: '查看全部 {count} 份食谱',
  showLessRecipes: '收起食谱',
  viewOnYouTube: '在 YouTube 观看',
  subscribeOnYouTube: '在 YouTube 订阅',
  analyzeNewVideos: '分析这个频道的新视频',
  discoverMoreRecipes: '发掘更多食谱',
  newVideosToAnalyze: '待分析的新视频',
  showAllRecipes: '显示全部 {count} 份食谱 →',
  disclaimerTooltip: '本食谱、缩略图及创作者头像均属于原创作者所有。ChefChef 使用 AI 技术让您的烹饪体验更上一层楼。',

  // ChefChef Summary & Stats
  chefchefSummary: 'ChefChef 简介',
  chefchefStats: 'ChefChef 数据',
  mainStyle: '主要风格',
  avgTime: '平均时间',
  avgSteps: '平均步骤',
  minutes: '分钟',
  steps: '步骤',
  mixedStyle: '多元风格',
  youtubeChannelInfo: 'YouTube 频道信息（公开数据）',
  allRecipes: '所有食谱',
  expandDescription: '展开简介',
  collapseDescription: '收起简介',
  summaryTemplate: {
    intro: '{channelName} 在 ChefChef 上有 {recipeCount} 道食谱。',
    cuisine: '主要风格为{topCuisine}料理。',
    cuisineMixed: '涵盖多种料理风格。',
    difficulty: {
      mostlyEasy: '大部分食谱难度简单，适合初学者。',
      mostlyMedium: '难度适中，适合有基础的料理爱好者。',
      mostlyHard: '多为进阶料理，适合挑战自我的厨师。',
      mixed: '难度分布均匀，从简单到进阶都有。',
    },
    time: '平均料理时间约 {avgTime} 分钟，每道菜平均 {avgSteps} 个步骤。',
  },

  // Creators list page disclaimer
  sortingDisclaimer: '本结果按照公开 YouTube 数据排序',

  // Disclaimer
  disclaimer: 'ChefChef 与此创作者及 YouTube 无任何隶属关系。内容来自公开数据。',
  disclaimerShort: 'YouTube 公开数据。ChefChef 与创作者及 YouTube 无隶属关系，亦未获其背书',
  requestRemoval: '申请移除内容',

  // Empty states
  noCreatorsFound: '找不到符合条件的频道',
  noRecipesYet: '此频道尚无食谱',

  // SEO
  seoTitle: 'YouTube 频道 | ChefChef',
  seoDescription: '探索 400+ 位 YouTube 料理频道，包含中文、日文、韩文、英文等多国语言食谱。',
  creatorSeoTitle: '{name} 的食谱 | ChefChef',
  creatorSeoDescription: '在 ChefChef 上探索 {name} 的 {count} 份食谱。将 YouTube 料理视频转换成步骤式食谱。',
};
