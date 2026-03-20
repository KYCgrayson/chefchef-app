/**
 * Language Family Utilities
 *
 * Centralized language variant handling for ChefChef.
 * Single source of truth for all language mapping across web and mobile.
 *
 * Consolidates logic from:
 * - src/utils/channel-language-to-locale.ts (channelLanguageToLocale — SEO)
 * - src/services/search/channel-scoring.ts (getLanguageFamily)
 * - src/lib/creators-server.ts (getLanguageCodesForLocale)
 * - mobile/services/channelService.ts (getLanguageFamily)
 * - mobile/app/(tabs)/recipeV1.tsx (azureLocaleMap)
 */

/**
 * Supported canonical locale codes
 */
export type Locale = 'en' | 'zh-TW' | 'zh-CN' | 'ja' | 'ko';

/**
 * Language variant constants
 */
export const CHINESE_VARIANTS = ['zh', 'zh-TW', 'zh-CN', 'zh-HK', 'zh-Hant', 'zh-Hans', 'zh-SG'];
export const TRADITIONAL_CHINESE = ['zh-TW', 'zh-Hant', 'zh-HK'];
export const SIMPLIFIED_CHINESE = ['zh-CN', 'zh-Hans', 'zh-SG'];
export const ENGLISH_VARIANTS = ['en', 'en-US', 'en-GB', 'en-AU', 'en-CA', 'en-NZ'];
export const JAPANESE_VARIANTS = ['ja', 'ja-JP'];
export const KOREAN_VARIANTS = ['ko', 'ko-KR'];

/**
 * Get all language variants in a language family
 *
 * Reused from channel-scoring.ts and channelService.ts
 *
 * @example
 * getLanguageFamily('zh-TW') => ['zh', 'zh-TW', 'zh-CN', 'zh-HK', 'zh-Hant', 'zh-Hans', 'zh-SG']
 * getLanguageFamily('en-US') => ['en', 'en-US', 'en-GB', 'en-AU', 'en-CA', 'en-NZ']
 * getLanguageFamily('ja') => ['ja', 'ja-JP']
 * getLanguageFamily('ko') => ['ko', 'ko-KR']
 */
export function getLanguageFamily(userLanguage?: string): string[] {
  if (!userLanguage) return [];

  const lang = userLanguage.toLowerCase();

  // Chinese family (all variants)
  if (lang.startsWith('zh') || lang === 'cmn') {
    return CHINESE_VARIANTS;
  }

  // English family
  if (lang.startsWith('en')) {
    return ENGLISH_VARIANTS;
  }

  // Japanese family
  if (lang.startsWith('ja')) {
    return JAPANESE_VARIANTS;
  }

  // Korean family
  if (lang.startsWith('ko')) {
    return KOREAN_VARIANTS;
  }

  // Other languages (no variants)
  return [lang];
}

/**
 * Check if two languages belong to the same language family
 *
 * @example
 * isSameLanguageFamily('zh-TW', 'zh-CN') => true
 * isSameLanguageFamily('en-US', 'en-GB') => true
 * isSameLanguageFamily('en', 'ja') => false
 */
export function isSameLanguageFamily(lang1: string, lang2: string): boolean {
  const family1 = getLanguageFamily(lang1);
  const family2 = getLanguageFamily(lang2);

  return family1.some(l => family2.includes(l));
}

/**
 * Normalize language code to ChefChef's canonical locale format
 *
 * Handles Azure Speech SDK locale codes, device locales, and script variants.
 * Reused from mobile/lib/i18n.ts (mapDeviceLocale)
 *
 * @example
 * normalizeLanguageCode('zh-Hans') => 'zh-CN'  // Simplified Chinese script
 * normalizeLanguageCode('zh-Hant') => 'zh-TW'  // Traditional Chinese script
 * normalizeLanguageCode('en-US')   => 'en'     // Azure English locale
 * normalizeLanguageCode('ja-JP')   => 'ja'     // Azure Japanese locale
 * normalizeLanguageCode('zh')      => 'zh-CN'  // Default to Simplified
 */
export function normalizeLanguageCode(langCode: string): Locale {
  const lower = langCode.toLowerCase();

  // Traditional Chinese variants
  if (TRADITIONAL_CHINESE.some(v => lower.includes(v.toLowerCase()))) {
    return 'zh-TW';
  }

  // Simplified Chinese variants (including base 'zh')
  if (SIMPLIFIED_CHINESE.some(v => lower.includes(v.toLowerCase())) ||
      lower === 'zh' ||
      lower === 'cmn') {
    return 'zh-CN';
  }

  // Japanese variants
  if (lower.startsWith('ja')) {
    return 'ja';
  }

  // Korean variants
  if (lower.startsWith('ko')) {
    return 'ko';
  }

  // English variants (default fallback)
  return 'en';
}

/**
 * Convert canonical locale to Azure Speech SDK language code
 *
 * @example
 * toAzureSpeechCode('en')    => 'en-US'
 * toAzureSpeechCode('zh-TW') => 'zh-TW'
 * toAzureSpeechCode('zh-CN') => 'zh-CN'
 * toAzureSpeechCode('ja')    => 'ja-JP'
 */
export function toAzureSpeechCode(locale: Locale): string {
  const azureMap: Record<Locale, string> = {
    'zh-TW': 'zh-TW',
    'zh-CN': 'zh-CN',
    'en': 'en-US',
    'ja': 'ja-JP',
    'ko': 'ko-KR',
  };

  return azureMap[locale] || 'en-US';
}

/**
 * Normalize Azure Speech detection result to canonical locale
 *
 * Convenience wrapper around normalizeLanguageCode for Azure STT results
 *
 * @example
 * fromAzureSpeechCode('zh-Hans-CN') => 'zh-CN'
 * fromAzureSpeechCode('en-GB')      => 'en'
 * fromAzureSpeechCode('ja-JP')      => 'ja'
 */
export function fromAzureSpeechCode(azureCode: string): Locale {
  return normalizeLanguageCode(azureCode);
}

/**
 * Check if a language code is Traditional Chinese
 *
 * Used for script-aware matching in channel scoring
 *
 * @example
 * isTraditionalChinese('zh-TW')   => true
 * isTraditionalChinese('zh-Hant') => true
 * isTraditionalChinese('zh-CN')   => false
 */
export function isTraditionalChinese(lang: string): boolean {
  const lower = lang.toLowerCase();
  return TRADITIONAL_CHINESE.some(v => lower.includes(v.toLowerCase()));
}

/**
 * Check if a language code is Simplified Chinese
 *
 * Used for script-aware matching in channel scoring
 *
 * @example
 * isSimplifiedChinese('zh-CN')   => true
 * isSimplifiedChinese('zh-Hans') => true
 * isSimplifiedChinese('zh-TW')   => false
 */
export function isSimplifiedChinese(lang: string): boolean {
  const lower = lang.toLowerCase();
  return SIMPLIFIED_CHINESE.some(v => lower.includes(v.toLowerCase())) || lower === 'zh';
}

/**
 * Map YouTube channel language to our supported locales (SEO context).
 *
 * IMPORTANT: This is intentionally different from normalizeLanguageCode():
 * - channelLanguageToLocale: zh → zh-TW (YouTube SEO — most Chinese cooking content is Traditional)
 * - normalizeLanguageCode:   zh → zh-CN (Azure Speech — generic Chinese defaults to Simplified)
 *
 * Used by sitemap.ts, recipe pages, and creator pages for hreflang/canonical.
 *
 * @example
 * channelLanguageToLocale('zh')    => 'zh-TW'  // SEO default for Chinese
 * channelLanguageToLocale('ko')    => 'ko'
 * channelLanguageToLocale('es')    => 'en'      // Unsupported → x-default
 * channelLanguageToLocale(null)    => 'en'
 */
const CHANNEL_LANGUAGE_TO_LOCALE: Record<string, Locale> = {
  // Chinese variants → zh-TW (Traditional) or zh-CN (Simplified)
  'zh': 'zh-TW',
  'zh-TW': 'zh-TW',
  'zh-Hant': 'zh-TW',
  'zh-HK': 'zh-TW',
  'yue-Hant-HK': 'zh-TW',
  'zh-CN': 'zh-CN',
  'zh-Hans': 'zh-CN',
  // English variants → en
  'en': 'en',
  'en-US': 'en',
  'en-GB': 'en',
  'en-AU': 'en',
  // Japanese, Korean
  'ja': 'ja',
  'ko': 'ko',
  // Languages without matching locale → en (x-default)
  'es': 'en', 'es-ES': 'en', 'es-419': 'en',
  'th': 'en', 'fr': 'en', 'de': 'en',
  'hi': 'en', 'it': 'en', 'pt': 'en',
  'ru': 'en', 'tr': 'en', 'vi': 'en',
};

export function channelLanguageToLocale(language: string | null | undefined): Locale {
  if (!language) return 'en';
  return CHANNEL_LANGUAGE_TO_LOCALE[language.trim()] || 'en';
}

/**
 * Convert canonical locale to YouTube caption language code (cc_lang_pref)
 *
 * YouTube uses ISO 639-1 + script subtags for Chinese variants.
 * Other languages use simple ISO 639-1 codes.
 *
 * @example
 * toYouTubeCaptionCode('zh-TW') => 'zh-Hant'
 * toYouTubeCaptionCode('zh-CN') => 'zh-Hans'
 * toYouTubeCaptionCode('en')    => 'en'
 * toYouTubeCaptionCode('ja')    => 'ja'
 * toYouTubeCaptionCode('ko')    => 'ko'
 */
export function toYouTubeCaptionCode(locale: Locale): string {
  const ytCaptionMap: Record<Locale, string> = {
    'zh-TW': 'zh-Hant',
    'zh-CN': 'zh-Hans',
    'en': 'en',
    'ja': 'ja',
    'ko': 'ko',
  };

  return ytCaptionMap[locale] || 'en';
}
