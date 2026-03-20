import type { CommonTranslations } from '@/types/translations';

export const common: CommonTranslations = {
  // Loading states
  loading: '로딩 중...',
  loadingMore: '더 불러오는 중...',
  refreshing: '새로고침 중...',

  // Actions
  save: '저장',
  cancel: '취소',
  confirm: '확인',
  delete: '삭제',
  edit: '편집',
  share: '공유',
  copy: '복사',
  copyLink: '링크 복사',
  copied: '복사되었습니다!',
  close: '닫기',
  done: '완료',
  retry: '다시 시도',
  reload: '새로고침',
  ok: '확인',

  // Errors
  error: '오류가 발생했습니다',
  errorOccurred: '오류가 발생했습니다',
  tryAgain: '다시 시도',
  success: '성공',
  failed: '실패',

  // Search
  searchPlaceholder: '레시피 검색 또는 URL 붙여넣기',
  searchPlaceholders: [
    '레시피 검색',
    'YouTube URL 붙여넣기',
    '마파두부',
    '라멘',
    '스매시 버거',
    '두바이 초콜릿',
  ],

  // Auth
  loginRequired: '로그인 필요',
  pleaseSignIn: '로그인해주세요',

  // Generic
  pleaseTryAgain: '다시 시도해주세요',

  // Time
  justNow: '방금',
  minAgo: '{{count}}분 전',
  hoursAgo: '{{count}}시간 전',
  daysAgo: '{{count}}일 전',

  // Units
  minute: '분',
  minutes: '분',
  hour: '시간',
  hours: '시간',
  serving: '인분',
  servings: '인분',

  // Difficulty
  easy: '쉬움',
  medium: '보통',
  hard: '어려움',

  // Status
  status: '상태',
  notSet: '미설정',

  // Dismissal
  maybeLater: '나중에',
} as const;
