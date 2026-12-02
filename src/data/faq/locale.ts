import type { SiteLocale } from '../../i18n/locales';
import type { SiteFaqItem } from '../faq';
import { localizeInlineHtmlLinks } from '../../utils/localizeHtmlLinks';
import { siteFaqs as siteFaqsEn } from '../faq';
import { getCatalog } from '../catalog';
import { isUtilityEnabled } from '../../config/catalog';

function productListHtml(locale: SiteLocale): string {
  const links = getCatalog(locale).map((entry) => `<a href="${entry.path}">${entry.shortName}</a>`);
  return new Intl.ListFormat(locale, { type: 'conjunction' }).format(links);
}

export function getSiteFaqs(locale: SiteLocale): SiteFaqItem[] {
  const merged = siteFaqsEn.filter((item) => (item.requires ?? []).every(isUtilityEnabled));
  const productList = productListHtml(locale);
  return merged.map((item) => ({
    ...item,
    a: localizeInlineHtmlLinks(item.a.replace('{productList}', productList), locale),
  }));
}

export function getLandingFaqs(locale: SiteLocale): SiteFaqItem[] {
  return getSiteFaqs(locale)
    .filter((f) =>
      ['status', 'after-buy', 'ban-risk', 'platforms', 'license-move', 'products-page'].includes(f.id),
    )
    .map((item) => {
      if (locale === 'en' && item.id === 'products-page') {
        return {
          ...item,
          a: item.a.replace('Every product is on the', 'The FC27 cheats shop is the'),
        };
      }
      return item;
    });
}

export function getAllFaqs(locale: SiteLocale): SiteFaqItem[] {
  return getSiteFaqs(locale).filter((f) => f.topic !== 'all' && !f.scopes?.length);
}

export function getProductFaqs(
  locale: SiteLocale,
  slug: string,
  _kind: 'tier' | 'utility',
): SiteFaqItem[] {
  return getSiteFaqs(locale).filter((f) => f.scopes?.includes(slug));
}
