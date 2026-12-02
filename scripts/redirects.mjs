/** Static path redirects (301). Keys are pathname without query/hash. */
const PRODUCT_HOME = '/cheats/';

export const PATH_REDIRECTS = new Map([
  ['/blog', '/blog/'],
  ['/about', '/about/'],
  ['/contact', '/support/'],
  ['/contact/', '/support/'],
  ['/support', '/support/'],
  ['/privacy', '/privacy/'],
  ['/terms', '/terms/'],
  ['/faq', '/faq/'],
  ['/product', PRODUCT_HOME],
  ['/product/', PRODUCT_HOME],
  ['/cheats/compare', '/blog/'],
  ['/cheats/compare/', '/blog/'],
  ['/product/compare', '/blog/'],
  ['/product/compare/', '/blog/'],
  ['/cheats/fc27', PRODUCT_HOME],
  ['/cheats/fc27/', PRODUCT_HOME],
  ['/product/fc27', PRODUCT_HOME],
  ['/product/fc27/', PRODUCT_HOME],
  ['/fc-27-cheats', '/'],
  ['/fc-27-cheats/', '/'],
  ['/fc27-cheats', '/'],
  ['/fc27-cheats/', '/'],
  ['/fifa-27-cheats', '/'],
  ['/fifa-27-cheats/', '/'],
  ['/ea-fc-27-cheats', '/'],
  ['/ea-fc-27-cheats/', '/'],
  ['/buy-fc-27-cheats', '/'],
  ['/buy-fc-27-cheats/', '/'],
  ['/fc-27-trainer', PRODUCT_HOME],
  ['/fc-27-trainer/', PRODUCT_HOME],
  ['/fifa-27-hwid-spoofer', '/hwid-spoofer/'],
  ['/fifa-27-hwid-spoofer/', '/hwid-spoofer/'],
  ['/fc-27-hwid-spoofer', '/hwid-spoofer/'],
  ['/fc-27-hwid-spoofer/', '/hwid-spoofer/'],
  ['/fc-27-skin-changer', '/skin-changer/'],
  ['/fc-27-skin-changer/', '/skin-changer/'],
  ['/fc-27-cloud-dma', '/cloud-dma/'],
  ['/fc-27-cloud-dma/', '/cloud-dma/'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
  ['/sitemap-index.xml/', '/sitemap.xml'],
  ['/go', '/products/'],
  ['/go/', '/products/'],
  ['/go/setup-guides', '/blog/'],
  ['/go/setup-guides/', '/blog/'],
  ['/go/support-faq', '/faq/'],
  ['/go/support-faq/', '/faq/'],
]);

/** Paths that should not receive a forced trailing slash. */
export const TRAILING_SLASH_SKIP = /\.[a-z0-9]+$/i;

export function resolvePathRedirect(pathname) {
  if (pathname === '/go' || pathname.startsWith('/go/')) {
    const slashed = pathname.endsWith('/') ? pathname : `${pathname}/`;
    return PATH_REDIRECTS.get(pathname) || PATH_REDIRECTS.get(slashed) || null;
  }

  const direct = PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname.length > 1 && pathname.endsWith('/')) {
    const unsuffixed = PATH_REDIRECTS.get(pathname.slice(0, -1));
    if (unsuffixed) return unsuffixed;
  }

  if (pathname !== '/' && !pathname.endsWith('/') && !TRAILING_SLASH_SKIP.test(pathname)) {
    return `${pathname}/`;
  }

  return null;
}