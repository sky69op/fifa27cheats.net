/** Bump when replacing `public/images/brand/brand-logo.webp` so browsers refetch variants. */
export const BRAND_LOGO_ASSET_VERSION = 12;

/** Site logo paths under `public/images/brand/` (generated from supplied brand artwork). */
export const BRAND_LOGO_MASTER = `/images/brand/brand-logo.webp?v=${BRAND_LOGO_ASSET_VERSION}`;

/** Used in Organization / publisher schema (≥112px recommended). */
export const BRAND_LOGO_SCHEMA = `/images/brand/brand-logo-512.webp?v=${BRAND_LOGO_ASSET_VERSION}`;

/** Header mark. Footer and forum pass their own alt so the same file is not described twice. */
export const BRAND_LOGO_ALT =
  'FC27 Cheats logo mark for EA SPORTS FC 27 PC utilities and setup guides.';
export const BRAND_LOGO_ALT_FOOTER =
  'FC27 Cheats footer logo beside the site name.';
export const BRAND_LOGO_ALT_FORUM =
  'FC27 Cheats forum logo in the editorial Q&A sidebar.';