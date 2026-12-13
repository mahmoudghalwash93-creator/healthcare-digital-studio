import { en, type SiteContent } from "./en";

export type Locale = "en" | "ar";

export const locales: Locale[] = ["en", "ar"];
export const defaultLocale: Locale = "en";

/**
 * Translation registry. English is complete.
 * To add Arabic: create `lib/content/ar.ts` exporting an object typed as
 * `SiteContent`, register it below, set `locale: "ar"` in `lib/site.config.ts`,
 * then add an Arabic webfont in `app/layout.tsx` (see README, "Arabic support").
 */
const dictionaries: Partial<Record<Locale, SiteContent>> = { en };

export function getContent(locale: Locale = defaultLocale): SiteContent {
  return dictionaries[locale] ?? en;
}

export function isRtl(locale: Locale = defaultLocale): boolean {
  return locale === "ar";
}

export function dir(locale: Locale = defaultLocale): "ltr" | "rtl" {
  return isRtl(locale) ? "rtl" : "ltr";
}

export type { SiteContent };
