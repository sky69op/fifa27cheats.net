import { defineMiddleware } from 'astro:middleware';
import { resolveOutboundRedirect } from './config/outbound-redirects.mjs';
import { resolveForumQueryRedirect, resolveLocaleRoutingRedirect } from './config/locale-routing.mjs';
import { resolvePathRedirect } from '../scripts/redirects.mjs';

function settlePathname(pathname: string) {
  let path = pathname || '/';
  if (path.length > 1 && path.toLowerCase().endsWith('/index.html')) {
    path = path.slice(0, -'/index.html'.length) || '/';
  }
  if (!path.split('/').pop()?.includes('.') && !path.includes('%')) path = path.toLowerCase();
  const localeRoute = resolveLocaleRoutingRedirect(path);
  if (localeRoute?.status === 301 && localeRoute.location) path = localeRoute.location;
  const pathRedirect = resolvePathRedirect(path);
  if (pathRedirect && pathRedirect !== path) path = pathRedirect;
  if (path !== '/' && !path.endsWith('/') && !/\.[a-z0-9]+$/i.test(path)) path = `${path}/`;
  return path;
}

export const onRequest = defineMiddleware((context, next) => {
  const url = new URL(context.request.url);
  const { pathname, search, hash } = url;

  const destination = resolveOutboundRedirect(pathname.toLowerCase(), search);
  if (destination) {
    return new Response(null, {
      status: 302,
      headers: { Location: destination, 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' },
    });
  }

  if (!/^\/404\/?$/i.test(pathname)) {
    const settled = settlePathname(pathname);
    const forumQuery = resolveForumQueryRedirect(settled, search);
    if (forumQuery) return context.redirect(`${forumQuery}${hash}`, 301);
    if (settled !== pathname) return context.redirect(`${settled}${search}${hash}`, 301);
  }

  return next();
});
