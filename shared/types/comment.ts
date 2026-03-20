/**
 * Comment Types - Shared between Web + Mobile
 *
 * Defines the structure of recipe comments used across all platforms.
 * This ensures consistency between web and mobile implementations.
 *
 * @module shared/types/comment
 */

/**
 * Comment object returned from database/API
 */
export interface Comment {
  /** Unique comment ID (UUID) */
  id: string;

  /** Recipe this comment belongs to */
  recipe_id: string;

  /** User who posted the comment */
  user_id: string;

  /** Comment text content */
  text: string;

  /** Optional photo URL attached to comment */
  photo_url?: string;

  /** When comment was created */
  created_at: string;

  /** When comment was last edited */
  updated_at?: string;

  /** Denormalized user display name */
  user_name: string;

  /** Denormalized user avatar URL */
  user_avatar_url?: string;

  /** Number of times comment was edited */
  edit_count?: number;

  /** Soft delete flag */
  is_deleted?: boolean;
}

/**
 * Data required to create or update a comment
 */
export interface CommentFormData {
  /** Comment text (required) */
  text: string;

  /** Optional photo URL (from upload API) */
  photo_url?: string;
}

/**
 * API response from GET /api/comments/get
 */
export interface FetchCommentsResponse {
  success: boolean;
  data?: Comment[];
  error?: string;
  details?: string;
}

/**
 * API response from POST /api/comments/add
 */
export interface PostCommentResponse {
  success: boolean;
  data?: Comment;
  error?: string;
  details?: string;
}

/**
 * API response from PUT /api/comments/edit
 */
export interface EditCommentResponse {
  success: boolean;
  data?: Comment;
  error?: string;
  details?: string;
}

/**
 * API response from DELETE /api/comments/delete
 */
export interface DeleteCommentResponse {
  success: boolean;
  error?: string;
  details?: string;
}

/**
 * API response from POST /api/photos/upload
 */
export interface UploadPhotoResponse {
  success: boolean;
  url?: string;
  error?: string;
  details?: string;
}
