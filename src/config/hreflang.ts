import type { LinkItem } from '@astrojs/sitemap';
import { localizePath, stripLocalePrefix } from '../i18n/paths';
import { DEFAULT_LOCALE } from '../i18n/locales';
import { canonicalUrl } from './seo';

export type HreflangAlternate = { hreflang: string; href: string };

/** One English alternate. This site has no other language versions. */
export function hreflangAlternatesForPath(pathname: string): HreflangAlternate[] {
  const basePath = stripLocalePrefix(pathname);
  const href = canonicalUrl(localizePath(basePath, DEFAULT_LOCALE));
  return [
    { hreflang: 'en', href },
    { hreflang: 'x-default', href },
  ];
}

/** Sitemap `xhtml:link` alternates for the same pathname cluster. */
export function sitemapAlternateLinks(pathname: string): LinkItem[] {
  return hreflangAlternatesForPath(pathname).map(({ hreflang, href }) => ({
    lang: hreflang,
    url: href,
  }));
}

export function isIndexablePath(pathname: string): boolean {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;

  if (path.includes('/404') || path.startsWith('/go/') || path.includes('/rss.xml')) {
    return false;
  }
  if (path === '/en/' || path.startsWith('/en/')) return false;

  return true;
}
