import {
  checkoutDestination,
  resolveCheckoutPathRedirect,
  SUPPORT_ROUTE,
  SUPPORT_TICKET_URL,
} from './checkout-redirects.mjs';

export const SUPPORT_CHANNELS = {
  tickets: { path: SUPPORT_ROUTE, destination: SUPPORT_TICKET_URL, label: 'Support tickets' },
  documentation: { path: '/blog/', destination: '/blog/', label: 'Setup guides' },
  faq: { path: '/faq/', destination: '/faq/', label: 'Frequently asked questions' },
};

export function resolveOutboundRedirect(pathname, search) {
  const checkout = resolveCheckoutPathRedirect(pathname);
  if (checkout) return checkoutDestination(checkout, search);
  const slashed = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (pathname === SUPPORT_ROUTE || slashed === SUPPORT_ROUTE) return SUPPORT_TICKET_URL;
  return null;
}
