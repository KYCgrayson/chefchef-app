/**
 * 🍳 Recipe Types - 共享模組（Web + Mobile）
 *
 * 此模組定義跨平台的食譜相關資料型別
 * 統一 web 和 mobile 的型別定義，避免不一致問題
 *
 * @module shared/types/recipe
 */

/**
 * 材料項目（雙語支援）
 *
 * 匹配實際 Database 儲存格式 (來自 LLM 輸出)
 * 支援中文和英文欄位名稱，用於未來的多語言擴展
 */
export interface IngredientItem {
  // === Chinese field names (primary - from database) ===
  /** 材料名稱（中文）- 實際 DB 儲存的欄位名稱 */
  食材?: string;
  /** 份量（中文）- 實際 DB 儲存的欄位名稱 */
  份量?: string;

  // === English field names (optional - for bilingual support) ===
  /** Ingredient name (English) */
  ingredient?: string;
  /** 名稱（通用） */
  name?: string;
  /** Amount (English) */
  amount?: string;
  /** Quantity (English) */
  quantity?: string;

  // === Optional fields ===
  /** 單位（可選） */
  unit?: string;
  /** 備註（可選） */
  notes?: string;
}

/**
 * 烹飪步驟項目（雙語支援）
 *
 * 匹配實際 Database 儲存格式 (來自 LLM 輸出)
 * 包含步驟說明和對應的影片時間戳
 */
export interface StepItem {
  // === Chinese field names (primary - from database) ===
  /** 步驟說明（中文）- 實際 DB 儲存的欄位名稱 */
  步驟說明?: string;
  /** 時間代碼（中文，格式："00:30"）- 實際 DB 儲存的欄位名稱 */
  時間代碼?: string;
  /** 步驟內容（中文，可選） */
  步驟內容?: string;
  /** 關鍵提醒（中文，可選） */
  關鍵提醒?: string;

  // === English field names (optional - for bilingual support) ===
  /** Description (English) */
  description?: string;
  /** Content (English) */
  content?: string;
  /** Timecode (English, format: "00:30") */
  timecode?: string;
  /** Timestamp (English) */
  timestamp?: string;

  // === Optional fields ===
  /** 步驟編號（可選，通常是陣列 index） */
  步驟編號?: number;
  /** Step number (English) */
  step_number?: number;
  /** 順序（通用） */
  order?: number;
  /** 影片開始時間戳（秒，可選） */
  timestamp_start?: number;
  /** 影片結束時間戳（秒，可選） */
  timestamp_end?: number;
  /** 提示（可選） */
  tips?: string[];
  /** 圖片 URL（可選） */
  image_url?: string;
}

/**
 * 烹飪難度
 */
export type CookingDifficulty = 'easy' | 'medium' | 'hard' | '簡單' | '中等' | '困難';

/**
 * 完整食譜資料（Database Schema）
 *
 * 這是從 Supabase `recipes` 表格返回的完整資料結構
 */
export interface Recipe {
  // === 主鍵與識別 ===
  /** 食譜 ID (UUID) */
  id: string;
  /** YouTube 影片 ID */
  video_id?: string;
  /** SEO-friendly URL slug (format: {seo_dish_name}-{youtube_video_id}) */
  url_slug?: string;

  // === 基本資訊 ===
  /** 料理名稱（主語言） */
  dish_name: string;
  /** 料理名稱（英文，可選） */
  dish_name_en?: string;
  /** 摘要說明 */
  summary: string;
  /** 縮圖 URL */
  thumbnail_url: string;

  // === 材料與步驟 ===
  /** 材料清單（JSON） */
  ingredients?: IngredientItem[];
  /** 烹飪步驟（JSON） */
  steps?: StepItem[];
  /** 烹飪步驟（別名，與 steps 相同） */
  cooking_steps?: any[];
  /** 步驟注意事項（JSON） */
  step_notes?: any[];
  /** 重要提示（JSON 字串陣列） */
  important_notes?: string[];
  /** 烹飪順序（JSON 字串陣列） */
  cooking_sequence?: string[];

  // === 時間與份量 ===
  /** 準備時間（分鐘） */
  prep_time_minutes?: number;
  /** 烹飪時間（分鐘） */
  cook_time_minutes?: number;
  /** 總烹飪時間（字串格式，例如："25 分鐘" 或 "1 小時 30 分鐘"）- 實際 DB 欄位 */
  total_cooking_time?: string | null;
  /** 份量 */
  servings?: string;

  // === 難度與分類 ===
  /** 難度 */
  difficulty?: CookingDifficulty;
  /** 菜系標籤（例如：chinese, japanese, western） */
  cuisine_tags?: string[];
  /** 餐別標籤（例如：breakfast, lunch, dinner） */
  meal_type_tags?: string[];
  /** 飲食標籤（例如：vegetarian, vegan, gluten-free） */
  dietary_tags?: string[];

  // === 影片資訊 ===
  /** YouTube 影片 URL */
  video_url?: string;
  /** YouTube 影片 URL（別名） */
  youtube_url?: string;
  /** 影片標題 */
  video_title?: string;
  /** 影片時長（字串格式，例如："PT10M30S"） */
  duration?: string;
  /** 影片時長（秒數） */
  duration_seconds?: number;
  /** 頻道名稱 */
  channel_name?: string;
  /** 頻道 ID */
  channel_id?: string;

  // === 語言資訊 ===
  /** 食譜內容語言（基於 AI 分析，14.6% 覆蓋率） */
  recipe_language?: string;
  /**
   * 影片語言（基於 youtube_channels.language，100% 覆蓋率）
   * ⚠️ 前端過濾應使用 youtube_channels.language，不是此欄位
   */
  detected_language?: string;

  // === 統計與互動 ===
  /** 檢視次數 */
  view_count?: number;
  /** 按讚次數 */
  like_count?: number;
  /** 收藏次數 */
  favorite_count?: number;

  // === 審核與狀態 ===
  /** 是否已審核通過 */
  approved?: boolean;
  /** 審核者 */
  approved_by?: string;
  /** 審核時間 */
  approved_at?: string;
  /** 分析版本 */
  analysis_version?: string;

  // === 時間戳 ===
  /** 建立時間 */
  created_at?: string;
  /** 更新時間 */
  updated_at?: string;
  /** 發布時間（YouTube） */
  published_at?: string;

  // === 處理資訊（可選） ===
  /** 處理元資料（JSON） */
  processing_metadata?: ProcessingMetadata;
  /** AI 信心分數 */
  ai_confidence?: number;

  // === 關聯資料（從 Supabase JOIN 查詢） ===
  /** 影片資料（來自 JOIN videos 表） - can be object or array depending on query */
  videos?: {
    channel_id?: string;
    youtube_channels?: {
      language?: string;
      primary_language?: string;
    };
  } | { channel_id?: string }[] | any;
}

/**
 * 食譜卡片資料（用於列表顯示）
 *
 * 輕量版本的 Recipe，用於食譜庫、搜尋結果等列表頁面
 */
export interface RecipeCard {
  id: string;
  dish_name: string;
  dish_name_en?: string;
  summary: string;
  thumbnail_url: string;
  video_id: string;
  /** SEO-friendly URL slug (format: {seo_dish_name}-{youtube_video_id}) */
  url_slug?: string;
  difficulty?: CookingDifficulty;
  /** 總烹飪時間（字串格式，與 DB 一致） */
  total_cooking_time?: string | null;
  servings?: string;
  cuisine_tags?: string[];
  favorite_count?: number;
  created_at: string;

  /** 頻道名稱（用於卡片顯示） */
  channel_name?: string;
  /** 觀看次數（用於卡片顯示） */
  view_count?: number;
  /** 🌍 Number of available translations (for glow effect) */
  translationCount?: number;

  /** 是否已收藏（僅在前端使用，不在 database） */
  isFavorited?: boolean;

  /** 資料來源（僅在前端使用，用於區分已解析食譜和 YouTube 影片） */
  source?: 'recipe' | 'youtube';
}

/**
 * 處理元資料（Process Metadata）
 *
 * 用於記錄食譜處理過程的詳細資訊
 */
export interface ProcessingMetadata {
  // 影片資訊
  videoTitle: string;
  videoDescription: string;
  channelName: string;
  channelId?: string;
  viewCount: number;
  likeCount: number;
  publishedAt: string;
  duration: string;
  thumbnailUrl: string;
  youtubeVideoId: string;
  videoUrl: string;

  // 處理資訊
  processingTime: string;
  promptVersion: string;
  model: string;
  analysisTimestamp: string;

  // 字幕資訊
  subtitle: {
    source: string;
    language: string;
    confidence: string;
    length: number;
    hasTimestamps: boolean;
    segmentCount: number;
    totalDuration: number;
  };

  // 分析統計
  analysis: {
    aiConfidence: number;
    ingredientsCount: number;
    cookingStepsCount: number;
    totalWords: number;
    difficulty: string;
    estimatedTime: string;
  };
}

/**
 * 食譜過濾選項（用於搜尋和過濾）
 */
export interface RecipeFilters {
  /** 搜尋關鍵字 */
  query?: string;
  /** 菜系過濾 */
  cuisines?: string[];
  /** 難度過濾 */
  difficulties?: CookingDifficulty[];
  /** 餐別過濾 */
  mealTypes?: string[];
  /** 飲食限制過濾 */
  dietaryTags?: string[];
  /** 烹飪時間範圍（分鐘） */
  timeRange?: {
    min?: number;
    max?: number;
  };
  /** 語言過濾（使用 youtube_channels.language） */
  language?: string;
  /** 排序方式 */
  sortBy?: 'newest' | 'popular' | 'time_asc' | 'time_desc' | 'relevance';
  /** 分頁 */
  page?: number;
  limit?: number;
}

/**
 * 食譜列表回應（API Response）
 */
export interface RecipeListResponse {
  success: boolean;
  recipes: RecipeCard[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
  filters?: RecipeFilters;
}

/**
 * 食譜詳細回應（API Response）
 */
export interface RecipeDetailResponse {
  success: boolean;
  recipe: Recipe;
  isFavorited?: boolean;
  relatedRecipes?: RecipeCard[];
}

/**
 * 簡化的食譜型別（用於舊版相容）
 *
 * @deprecated 使用 Recipe 替代
 */
export interface LegacyRecipe {
  title: string;
  description: string;
  ingredients: Ingredient[];
  steps: Step[];
  videoUrl: string;
  videoId: string;
  duration: string;
  difficulty: 'easy' | 'medium' | 'hard';
  servings: number;
  prepTime: string;
  cookTime: string;
}

/**
 * 簡化的材料型別（用於舊版相容）
 *
 * @deprecated 使用 IngredientItem 替代
 */
export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
}

/**
 * 簡化的步驟型別（用於舊版相容）
 *
 * @deprecated 使用 StepItem 替代
 */
export interface Step {
  order: number;
  description: string;
  timestamp: string;
  tips?: string[];
}

/**
 * 型別守衛：檢查是否為有效的 IngredientItem
 */
export function isValidIngredient(item: any): item is IngredientItem {
  return (
    typeof item === 'object' &&
    item !== null &&
    (typeof item.食材名稱 === 'string' || typeof item.ingredient_name === 'string' || typeof item.name === 'string') &&
    (typeof item.份量 === 'string' || typeof item.amount === 'string')
  );
}

/**
 * 型別守衛：檢查是否為有效的 StepItem
 */
export function isValidStep(item: any): item is StepItem {
  return (
    typeof item === 'object' &&
    item !== null &&
    (typeof item.步驟編號 === 'number' || typeof item.step_number === 'number' || typeof item.order === 'number') &&
    (typeof item.步驟說明 === 'string' || typeof item.description === 'string' || typeof item.content === 'string') &&
    typeof item.timestamp_start === 'number' &&
    typeof item.timestamp_end === 'number'
  );
}

/**
 * 型別守衛：檢查是否為完整的 Recipe
 */
export function isValidRecipe(data: any): data is Recipe {
  return (
    typeof data === 'object' &&
    data !== null &&
    typeof data.id === 'string' &&
    typeof data.video_id === 'string' &&
    typeof data.dish_name === 'string' &&
    Array.isArray(data.ingredients) &&
    Array.isArray(data.steps)
  );
}
