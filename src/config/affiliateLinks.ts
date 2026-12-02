/**
 * Affiliate destinations — edit `checkout-redirects.mjs` (single runtime source).
 * This module exists so TypeScript imports can discover the same URLs.
 */
export {
  CHECKOUT_URLS as AFFILIATE_URLS,
  CHECKOUT_ROUTES as AFFILIATE_ROUTES,
  SUPPORT_TICKET_URL,
  SUPPORT_ROUTE,
} from './checkout-redirects.mjs';