import type { Translations } from './types';
import { DEFAULT_LOCALE, isSiteLocale, type SiteLocale } from './locales';
import { localizePath } from './paths';
import { finalizeLocaleDictionary } from './brandTokens';
import { en } from './en';

const dictionaries: Record<SiteLocale, Translations> = {
  en: finalizeLocaleDictionary(en),
};

export function getTranslations(locale: string | undefined): Translations {
  if (locale && isSiteLocale(locale)) return dictionaries[locale];
  return dictionaries[DEFAULT_LOCALE];
}

/** Locale + dictionary + path localizer for Astro frontmatter. */
export function useLocale(currentLocale: string | undefined) {
  const locale = (currentLocale && isSiteLocale(currentLocale) ? currentLocale : DEFAULT_LOCALE) as SiteLocale;
  const t = getTranslations(locale);
  const lp = (path: string) => localizePath(path, locale);
  return { locale, t, lp };
}

export type { Translations } from './types';
export type { NavId, NavLink } from './types';
export { LOCALES, DEFAULT_LOCALE, type SiteLocale } from './locales';
export {
  getLocalizedPath,
  localizePath,
  localeFromPathname,
  stripLocalePrefix,
} from './paths';

/** @deprecated Use getTranslations(Astro.currentLocale) in pages and layouts. */
export const t = en;
