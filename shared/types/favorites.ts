/**
 * Shared type definitions for favorites feature
 * Used by both web and mobile platforms
 *
 * @module shared/types/favorites
 */

import type { Recipe } from './recipe';

/**
 * Database record from user_favorites table
 */
export interface FavoriteRecord {
  id: string;
  user_id: string;
  profile_id: string;
  recipe_id: string;
  created_at: string;
  last_viewed_at?: string;
}

/**
 * Recipe with favorite metadata
 * Used when displaying favorite recipes in lists
 */
export interface FavoriteRecipe extends Recipe {
  favorited_at: string;
}

/**
 * Map of recipe IDs to favorite status
 * Key: recipe_id, Value: true if favorited, false otherwise
 *
 * Used for bulk status checks and UI state management
 */
export type FavoriteMap = Record<string, boolean>;

/**
 * API response for favorites list operations
 */
export interface FavoritesResponse {
  success: boolean;
  recipes?: FavoriteRecipe[];
  favoriteMap?: FavoriteMap;
  totalCount?: number;
  message?: string;
}

/**
 * API response for toggle favorite operations
 */
export interface ToggleFavoriteResponse {
  success: boolean;
  action: 'added' | 'removed' | 'already_favorited';
  message?: string;
}

/**
 * API response for favorite status check
 */
export interface FavoriteStatusResponse {
  success: boolean;
  isFavorited: boolean;
}

/**
 * API response for batch status check
 */
export interface BatchFavoriteStatusResponse {
  success: boolean;
  favorites: FavoriteMap;
}
