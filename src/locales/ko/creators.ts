import type { CreatorsTranslations } from '@/types/translations';

export const creators: CreatorsTranslations = {
  // Homepage carousel
  featuredTitle: 'YouTube 채널별로 찾기',
  featuredSubtitle: '좋아하는 요리 채널의 레시피를 발견하세요',
  viewAllChannels: '모든 채널 보기',

  // Homepage subcategories
  hiddenGems: '떠오르는 채널',
  hiddenGemsSubtitle: '팔로워 30만 미만의 떠오르는 채널',
  recentlyUpdated: '최근 업데이트',
  recentlyUpdatedSubtitle: '7일 이내 새 레시피',
  mostFollowers: '레시피 최다',
  mostFollowersSubtitle: '레시피가 가장 많은 채널',

  // Creators list page
  listTitle: 'YouTube 채널',
  listDescription: '400개 이상의 YouTube 요리 채널 탐색',
  searchPlaceholder: '채널명 검색...',
  filterLanguage: '언어',
  filterAllLanguages: '모든 언어',
  sortBy: '정렬',
  sortRecipeCount: '레시피 수',
  sortSubscribers: '구독자 수',
  sortNewest: '최신순',

  // Creator card
  subscribers: '명의 팔로워',
  subscribersShort: '팔로워',
  recipes: '레시피',
  recipesCount: '{count}개의 레시피',
  searchRecipes: '레시피 검색',

  // Creator detail page
  backToCreators: '채널 목록으로 돌아가기',
  videos: '개의 동영상',
  onChefChef: 'ChefChef에서',
  totalViews: '총 조회수',
  mostPopular: '인기 레시피',
  latestRecipes: '최신 레시피',
  viewAllRecipes: '모든 {count}개의 레시피 보기',
  showLessRecipes: '접기',
  viewOnYouTube: 'YouTube에서 보기',
  subscribeOnYouTube: 'YouTube에서 구독',
  analyzeNewVideos: '이 채널의 새 동영상 분석',
  discoverMoreRecipes: '더 많은 레시피 발견',
  newVideosToAnalyze: '분석할 새 동영상',
  showAllRecipes: '모든 {count}개의 레시피 보기 →',
  disclaimerTooltip: '모든 레시피, 썸네일 및 크리에이터 아바타는 원작자에게 귀속됩니다. ChefChef는 AI 기술을 사용하여 요리 경험을 향상시킵니다.',

  // ChefChef Summary & Stats
  chefchefSummary: 'ChefChef 소개',
  chefchefStats: 'ChefChef 통계',
  mainStyle: '주요 스타일',
  avgTime: '평균 시간',
  avgSteps: '평균 단계',
  minutes: '분',
  steps: '단계',
  mixedStyle: '다양한 스타일',
  youtubeChannelInfo: 'YouTube 채널 정보 (공개 정보)',
  allRecipes: '모든 레시피',
  expandDescription: '설명 보기',
  collapseDescription: '설명 숨기기',
  summaryTemplate: {
    intro: '{channelName}은(는) ChefChef에 {recipeCount}개의 레시피를 보유하고 있습니다.',
    cuisine: '{topCuisine} 요리를 전문으로 합니다.',
    cuisineMixed: '다양한 요리 스타일을 다루고 있습니다.',
    difficulty: {
      mostlyEasy: '대부분의 레시피는 초보자에게 적합합니다.',
      mostlyMedium: '중급 난이도로, 가정 요리사에게 적합합니다.',
      mostlyHard: '경험 많은 요리사를 위한 고급 레시피입니다.',
      mixed: '초보자부터 상급자까지 다양한 난이도의 레시피가 있습니다.',
    },
    time: '평균 조리 시간은 {avgTime}분이며, 레시피당 평균 {avgSteps}단계입니다.',
  },

  // Creators list page disclaimer
  sortingDisclaimer: '공개 YouTube 데이터를 기준으로 정렬',

  // Disclaimer
  disclaimer: 'ChefChef는 이 크리에이터 및 YouTube와 제휴하지 않습니다. 콘텐츠는 공개 데이터에서 가져왔습니다.',
  disclaimerShort: 'YouTube 공개 데이터. ChefChef는 크리에이터 및 YouTube와 제휴 또는 보증 관계 없음',
  requestRemoval: '콘텐츠 삭제 요청',

  // Empty states
  noCreatorsFound: '조건에 맞는 채널이 없습니다',
  noRecipesYet: '이 채널의 레시피가 아직 없습니다',

  // SEO
  seoTitle: 'YouTube 채널 | ChefChef',
  seoDescription: '중국어, 일본어, 한국어, 영어 등 400개 이상의 YouTube 요리 채널 레시피를 탐색하세요.',
  creatorSeoTitle: '{name} 레시피 | ChefChef',
  creatorSeoDescription: 'ChefChef에서 {name}의 {count}개의 레시피를 탐색하세요. YouTube 요리 동영상을 단계별 레시피로 변환.',
};
