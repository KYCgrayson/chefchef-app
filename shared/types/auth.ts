/**
 * 🔐 Shared Authentication Types
 *
 * Platform-agnostic type definitions for authentication.
 * Used by both web and mobile applications.
 */

import type { User } from '@supabase/supabase-js'

/**
 * Notification settings stored as JSONB in user_profiles
 * Default: {"email": true, "push": true, "marketing": false}
 */
export interface NotificationSettings {
  email: boolean
  push: boolean
  marketing: boolean
}

/**
 * User profile stored in user_profiles table
 * Matches database schema exactly
 */
export interface UserProfile {
  id: string
  auth_id: string
  email: string | null
  name: string
  avatar_url?: string | null
  provider: string
  preferred_language: string
  difficulty_preference: string
  xp: number
  level: number
  last_login_at: string
  created_at: string
  updated_at: string
  role?: 'admin' | 'user' | 'moderator'
  region?: string | null
  notification_settings?: NotificationSettings | null
  account_tier_id?: string | null
  // 💎 Premium subscription fields
  is_premium?: boolean
  premium_expires_at?: string | null
  has_recipe_bundle?: boolean
  recipe_unlock_credits?: number // Voice unlock credits from consumable purchases
  active_trial_ends_at?: string | null // Trial expiration from level perks
  banked_trial_days?: number | null // Trial days frozen while subscription active
}

/**
 * Authenticated user object
 * Combines Supabase User with our user_profiles data
 */
export interface AuthUser {
  profile: UserProfile | null
  source: 'supabase' | null
  user: User | null
}

/**
 * Return type for useAuth hook
 * Provides consistent interface across web and mobile
 */
export interface UseAuthReturn {
  user: User | null
  profile: UserProfile | null
  isLoading: boolean
  isAuthenticated: boolean
  source: 'supabase' | null
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

/**
 * Auth state for context providers
 * Internal state management for AuthContext
 */
export interface AuthState {
  user: User | null
  profile: UserProfile | null
  isLoading: boolean
}

/**
 * Auth action types for reducers (if using useReducer pattern)
 */
export type AuthAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_PROFILE'; payload: UserProfile | null }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SIGN_OUT' }
  | { type: 'REFRESH_PROFILE' }
