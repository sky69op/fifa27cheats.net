export {
  stripEnglishLocalePrefix,
  stripPrefixedLocaleFromGo,
  hasNestedLocalePrefix,
  isPrefixedLocale,
  PREFIXED_LOCALES,
} from '../config/locale-routing.mjs';

import { DEFAULT_LOCALE } from './locales';

export function localeFromPathname(_pathname: string): typeof DEFAULT_LOCALE {
  return DEFAULT_LOCALE;
}
