import type { CreatorsTranslations } from '@/types/translations';

export const creators: CreatorsTranslations = {
  // Homepage carousel
  featuredTitle: '依 YouTube 頻道瀏覽',
  featuredSubtitle: '探索你喜愛的料理頻道的食譜',
  viewAllChannels: '查看所有頻道',

  // Homepage subcategories
  hiddenGems: '新星崛起',
  hiddenGemsSubtitle: '追蹤數不到 30 萬的潛力新星',
  recentlyUpdated: '最近更新',
  recentlyUpdatedSubtitle: '7 天內有新食譜',
  mostFollowers: '最多食譜',
  mostFollowersSubtitle: '食譜數量最多的頻道',

  // Creators list page
  listTitle: 'YouTube 頻道',
  listDescription: '探索 400+ 位 YouTube 料理頻道',
  searchPlaceholder: '搜尋頻道名稱...',
  filterLanguage: '語言',
  filterAllLanguages: '所有語言',
  sortBy: '排序',
  sortRecipeCount: '食譜數量',
  sortSubscribers: '訂閱數',
  sortNewest: '最新加入',

  // Creator card
  subscribers: '位追蹤者',
  subscribersShort: '追蹤',
  recipes: '食譜',
  recipesCount: '{count} 份食譜',
  searchRecipes: '搜尋食譜',

  // Creator detail page
  backToCreators: '返回頻道列表',
  videos: '支影片',
  onChefChef: '在 ChefChef 上',
  totalViews: '總瀏覽次數',
  mostPopular: '最受歡迎',
  latestRecipes: '最新食譜',
  viewAllRecipes: '查看全部 {count} 份食譜',
  showLessRecipes: '收起食譜',
  viewOnYouTube: '在 YouTube 觀看',
  subscribeOnYouTube: '在 YouTube 訂閱',
  analyzeNewVideos: '分析這個頻道的新影片',
  discoverMoreRecipes: '發掘更多食譜',
  newVideosToAnalyze: '待分析的新影片',
  showAllRecipes: '顯示全部 {count} 份食譜 →',
  disclaimerTooltip: '本食譜、縮圖及創作者頭像均屬於原創作者所有。ChefChef 使用 AI 技術讓您的烹飪體驗更上一層樓。',

  // ChefChef Summary & Stats
  chefchefSummary: 'ChefChef 簡介',
  chefchefStats: 'ChefChef 數據',
  mainStyle: '主要風格',
  avgTime: '平均時間',
  avgSteps: '平均步驟',
  minutes: '分鐘',
  steps: '步驟',
  mixedStyle: '多元風格',
  youtubeChannelInfo: 'YouTube 頻道資訊（公開資料）',
  allRecipes: '所有食譜',
  expandDescription: '展開簡介',
  collapseDescription: '收起簡介',
  summaryTemplate: {
    intro: '{channelName} 在 ChefChef 上有 {recipeCount} 道食譜。',
    cuisine: '主要風格為{topCuisine}料理。',
    cuisineMixed: '涵蓋多種料理風格。',
    difficulty: {
      mostlyEasy: '大部分食譜難度簡單，適合初學者。',
      mostlyMedium: '難度適中，適合有基礎的料理愛好者。',
      mostlyHard: '多為進階料理，適合挑戰自我的廚師。',
      mixed: '難度分布均勻，從簡單到進階都有。',
    },
    time: '平均料理時間約 {avgTime} 分鐘，每道菜平均 {avgSteps} 個步驟。',
  },

  // Creators list page disclaimer
  sortingDisclaimer: '本結果按照公開 YouTube 資料排序',

  // Disclaimer
  disclaimer: 'ChefChef 與此創作者及 YouTube 無任何隸屬關係。內容來自公開資料。',
  disclaimerShort: 'YouTube 公開資料。ChefChef 與創作者及 YouTube 無隸屬關係，亦未獲其背書',
  requestRemoval: '申請移除內容',

  // Empty states
  noCreatorsFound: '找不到符合條件的頻道',
  noRecipesYet: '此頻道尚無食譜',

  // SEO
  seoTitle: 'YouTube 頻道 | ChefChef',
  seoDescription: '探索 400+ 位 YouTube 料理頻道，包含中文、日文、韓文、英文等多國語言食譜。',
  creatorSeoTitle: '{name} 的食譜 | ChefChef',
  creatorSeoDescription: '在 ChefChef 上探索 {name} 的 {count} 份食譜。將 YouTube 料理影片轉換成步驟式食譜。',
};
