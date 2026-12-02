/**
 * EA SPORTS FC 27 product lineup.
 * Public store is `/cheats/`. Utilities: HWID Spoofer, Cloud DMA, Skin Changer.
 * Checkout destinations live in `src/config/checkout-redirects.mjs`.
 */
import { PRODUCT_BASE, HWID_SPOOFER_PATH, PRODUCTS_HUB_PATH, SKIN_CHANGER_PATH, CLOUD_DMA_PATH } from './site';

export { PRODUCT_BASE, HWID_SPOOFER_PATH, PRODUCTS_HUB_PATH, SKIN_CHANGER_PATH, CLOUD_DMA_PATH };

/** Primary cheat product served at `PRODUCT_BASE` (store page). */
export const CHEATS_PRIMARY_SLUG = 'fc27' as const;

/** Cheat slugs referenced in copy and checkout, only the store slug is a public page. */
export const CHEAT_PRODUCT_SLUGS = [CHEATS_PRIMARY_SLUG] as const;

/** @deprecated Use `CHEAT_PRODUCT_SLUGS`, kept for scripts that expect `PRODUCT_SLUGS`. */
export const PRODUCT_SLUGS = CHEAT_PRODUCT_SLUGS;

export const HWID_SPOOFER_SLUG = 'hwid-spoofer';
export const CLOUD_DMA_SLUG = 'cloud-dma';
export const SKIN_CHANGER_SLUG = 'skin-changer';

/** FC 27 utilities with their own product pages. */
export const ALL_UTILITY_PRODUCT_SLUGS = [HWID_SPOOFER_SLUG, CLOUD_DMA_SLUG, SKIN_CHANGER_SLUG] as const;
export type UtilityProductSlug = (typeof ALL_UTILITY_PRODUCT_SLUGS)[number];

/** Utilities this site sells, in display order. */
export const UTILITY_PRODUCT_SLUGS: readonly UtilityProductSlug[] = [HWID_SPOOFER_SLUG, CLOUD_DMA_SLUG, SKIN_CHANGER_SLUG];

export const UTILITY_PRODUCT_PATHS: Record<UtilityProductSlug, string> = {
  [HWID_SPOOFER_SLUG]: HWID_SPOOFER_PATH,
  [CLOUD_DMA_SLUG]: CLOUD_DMA_PATH,
  [SKIN_CHANGER_SLUG]: SKIN_CHANGER_PATH,
};

export function isUtilityEnabled(slug: string): boolean {
  return (UTILITY_PRODUCT_SLUGS as readonly string[]).includes(slug);
}

function stripLocale(path: string): string {
  if (path === '/en' || path === '/en/') return '/';
  if (path.startsWith('/en/')) return path.slice(3);
  return path;
}

/** False for links to a utility page or checkout that this site does not sell. */
export function isProductHrefEnabled(href: string): boolean {
  const path = stripLocale(href.split(/[?#]/)[0]);
  for (const slug of ALL_UTILITY_PRODUCT_SLUGS) {
    if (isUtilityEnabled(slug)) continue;
    const page = UTILITY_PRODUCT_PATHS[slug];
    if (path === page || path === page.replace(/\/$/, '') || path.startsWith(`/go/${slug}`)) return false;
  }
  return true;
}
