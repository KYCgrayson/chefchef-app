import type { CommonTranslations } from '@/types/translations';

export const common: CommonTranslations = {
  // Loading states
  loading: '加载中...',
  loadingMore: '加载更多...',
  refreshing: '刷新中...',

  // Actions
  save: '保存',
  cancel: '取消',
  confirm: '确认',
  delete: '删除',
  edit: '编辑',
  share: '分享',
  copy: '复制',
  copyLink: '复制链接',
  copied: '已复制!',
  close: '关闭',
  done: '完成',
  retry: '重试',
  reload: '重新加载',
  ok: '确定',

  // Errors
  error: '发生错误',
  errorOccurred: '发生错误',
  tryAgain: '重试',
  success: '成功',
  failed: '失败',

  // Search
  searchPlaceholder: '搜索食谱或粘贴链接',
  searchPlaceholders: [
    '搜索食谱',
    '粘贴 YouTube 链接',
    '麻婆豆腐',
    '拉面',
    'Smash burger',
    '迪拜巧克力',
  ],

  // Auth
  loginRequired: '需要登录',
  pleaseSignIn: '请登录',

  // Generic
  pleaseTryAgain: '请重试',

  // Time
  justNow: '刚刚',
  minAgo: '{{count}}分钟前',
  hoursAgo: '{{count}}小时前',
  daysAgo: '{{count}}天前',

  // Units
  minute: '分钟',
  minutes: '分钟',
  hour: '小时',
  hours: '小时',
  serving: '人份',
  servings: '人份',

  // Difficulty
  easy: '简单',
  medium: '中等',
  hard: '困难',

  // Status
  status: '状态',
  notSet: '未设定',

  // Dismissal
  maybeLater: '稍后再说',
} as const;
