import type { CreatorsTranslations } from '@/types/translations';

export const creators: CreatorsTranslations = {
  // Homepage carousel
  featuredTitle: 'Browse by YouTube Channels',
  featuredSubtitle: 'Discover recipes from your favorite cooking channels',
  viewAllChannels: 'View All Channels',

  // Homepage subcategories
  hiddenGems: 'New & Growing',
  hiddenGemsSubtitle: 'Rising stars with under 300K followers',
  recentlyUpdated: 'Recently Updated',
  recentlyUpdatedSubtitle: 'New recipes within 7 days',
  mostFollowers: 'Most Recipes',
  mostFollowersSubtitle: 'Channels with the most recipes',

  // Creators list page
  listTitle: 'YouTube Channels',
  listDescription: 'Discover 400+ YouTube cooking channels',
  searchPlaceholder: 'Search channel name...',
  filterLanguage: 'Language',
  filterAllLanguages: 'All Languages',
  sortBy: 'Sort by',
  sortRecipeCount: 'Recipe Count',
  sortSubscribers: 'Subscribers',
  sortNewest: 'Newest',

  // Creator card
  subscribers: 'followers',
  subscribersShort: 'followers',
  recipes: 'recipes',
  recipesCount: '{count} recipes',
  searchRecipes: 'Search recipes',

  // Creator detail page
  backToCreators: 'Back to Channels',
  videos: 'videos',
  onChefChef: 'On ChefChef',
  totalViews: 'Total Views',
  mostPopular: 'Most Popular',
  latestRecipes: 'Latest Recipes',
  viewAllRecipes: 'View All {count} Recipes',
  showLessRecipes: 'Show Less',
  viewOnYouTube: 'View on YouTube',
  subscribeOnYouTube: 'Subscribe on YouTube',
  analyzeNewVideos: 'Analyze New Videos',
  discoverMoreRecipes: 'Discover More Recipes',
  newVideosToAnalyze: 'New Videos to Analyze',
  showAllRecipes: 'Show all {count} recipes →',
  disclaimerTooltip: 'All recipes, thumbnails, and creator avatars belong to their original creators. ChefChef uses AI technology to enhance your cooking experience.',

  // ChefChef Summary & Stats
  chefchefSummary: 'ChefChef Summary',
  chefchefStats: 'ChefChef Stats',
  mainStyle: 'Main Style',
  avgTime: 'Avg Time',
  avgSteps: 'Avg Steps',
  minutes: 'min',
  steps: 'steps',
  mixedStyle: 'Mixed Style',
  youtubeChannelInfo: 'YouTube channel info (public info)',
  allRecipes: 'All Recipes',
  expandDescription: 'Show description',
  collapseDescription: 'Hide description',
  summaryTemplate: {
    intro: '{channelName} has {recipeCount} recipes on ChefChef.',
    cuisine: 'Specializes in {topCuisine} cuisine.',
    cuisineMixed: 'Features a variety of cuisines.',
    difficulty: {
      mostlyEasy: 'Most recipes are beginner-friendly.',
      mostlyMedium: 'Moderate difficulty, great for home cooks.',
      mostlyHard: 'Advanced recipes for experienced cooks.',
      mixed: 'Offers recipes across all difficulty levels.',
    },
    time: 'Average cooking time is {avgTime} minutes with {avgSteps} steps per recipe.',
  },

  // Creators list page disclaimer
  sortingDisclaimer: 'Results sorted by public YouTube data',

  // Disclaimer
  disclaimer: 'ChefChef is not affiliated with this creator or YouTube. Content is sourced from publicly available data.',
  disclaimerShort: 'YouTube public data. ChefChef is not affiliated with or endorsed by creators or YouTube',
  requestRemoval: 'Request Content Removal',

  // Empty states
  noCreatorsFound: 'No channels match your criteria',
  noRecipesYet: 'No recipes from this channel yet',

  // SEO
  seoTitle: 'YouTube Channels | ChefChef',
  seoDescription: 'Discover 400+ YouTube cooking channels with recipes in Chinese, Japanese, Korean, English, and more.',
  creatorSeoTitle: '{name} Recipes | ChefChef',
  creatorSeoDescription: 'Explore {count} recipes from {name} on ChefChef. Transform YouTube cooking videos into step-by-step recipes.',
};
