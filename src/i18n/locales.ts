/** The public site is English only. */
export const DEFAULT_LOCALE = 'en' as const;

export const LOCALES = ['en'] as const;

export type SiteLocale = (typeof LOCALES)[number];

/** No other locale prefixes are published. */
export const PREFIXED_LOCALES = [] as const;

export type PrefixedLocale = (typeof PREFIXED_LOCALES)[number];

export function isSiteLocale(value: string): value is SiteLocale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isPrefixedLocale(value: string): value is PrefixedLocale {
  return (PREFIXED_LOCALES as readonly string[]).includes(value);
}
