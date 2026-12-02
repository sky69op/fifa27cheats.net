import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL } from '../src/config/site-url.mjs';

const STYLESHEET_PI = '<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>';

function field(block, name) {
  return block.match(new RegExp(`<${name}>([^<]*)</${name}>`))?.[1] ?? '';
}

function xhtmlLinks(block) {
  return [...block.matchAll(/<xhtml:link\b[^>]*\/?>/g)].map((match) => match[0]);
}

function formatUrlset(xml) {
  const urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => {
    const block = match[1];
    const lines = ['  <url>', `    <loc>${field(block, 'loc')}</loc>`];
    const lastmod = field(block, 'lastmod');
    const changefreq = field(block, 'changefreq');
    const priority = field(block, 'priority');
    if (lastmod) lines.push(`    <lastmod>${lastmod.slice(0, 10)}</lastmod>`);
    if (changefreq) lines.push(`    <changefreq>${changefreq}</changefreq>`);
    if (priority) lines.push(`    <priority>${priority}</priority>`);
    for (const link of xhtmlLinks(block)) {
      lines.push(`    ${link}`);
    }
    lines.push('  </url>');
    return lines.join('\n');
  });

  const hasXhtml = xml.includes('xhtml:link');
  const ns = hasXhtml
    ? 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"'
    : 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';

  return `<?xml version="1.0" encoding="UTF-8"?>
${STYLESHEET_PI}
<urlset ${ns}>
${urls.join('\n')}
</urlset>
`;
}

function assertIndexableLoc(loc) {
  const canonicalPrefix = `${SITE_URL}/`;
  if (!loc.startsWith(canonicalPrefix)) {
    throw new Error(`finalize-sitemap: loc is not the production canonical: ${loc}`);
  }
  if (loc.includes('www.') || loc.startsWith('http://')) {
    throw new Error(`finalize-sitemap: non-canonical host: ${loc}`);
  }
  const pathname = new URL(loc).pathname;
  const first = pathname.split('/').filter(Boolean)[0] ?? '';
  if (first.length === 2) {
    throw new Error(`finalize-sitemap: locale URL in sitemap: ${loc}`);
  }
  if (/^\/(?:go|404)(\/|$)/.test(pathname)) {
    throw new Error(`finalize-sitemap: non-indexable URL in sitemap: ${loc}`);
  }
}

/**
 * Merges every Astro sitemap chunk into one dist/sitemap.xml and deletes the index.
 */
export function finalizeSitemap(distDir = path.join(process.cwd(), 'dist')) {
  const destination = path.join(distDir, 'sitemap.xml');
  const chunks = fs.existsSync(distDir)
    ? fs.readdirSync(distDir).filter((name) => /^sitemap-\d+\.xml$/.test(name)).sort()
    : [];

  if (chunks.length === 0) {
    if (fs.existsSync(destination)) {
      const existing = fs.readFileSync(destination, 'utf8');
      for (const name of fs.readdirSync(distDir)) {
        if (name === 'sitemap.xml' || name === 'sitemap.xsl') continue;
        if (/^sitemap/i.test(name)) fs.unlinkSync(path.join(distDir, name));
      }
      const locs = [...existing.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1]);
      for (const loc of locs) assertIndexableLoc(loc);
      console.log('finalize-sitemap: dist/sitemap.xml already present.');
      return { urlCount: locs.length };
    }
    throw new Error('finalize-sitemap: no sitemap chunk found — run astro build first.');
  }

  const raw = chunks.map((name) => fs.readFileSync(path.join(distDir, name), 'utf8')).join('\n');
  const seen = new Set();
  const deduped = raw.replace(/<url>[\s\S]*?<\/url>/g, (block) => {
    const loc = block.match(/<loc>([^<]*)<\/loc>/)?.[1] ?? '';
    assertIndexableLoc(loc);
    if (seen.has(loc)) return '';
    seen.add(loc);
    return block;
  });
  const urlCount = (deduped.match(/<url>/g) ?? []).length;

  if (urlCount === 0) {
    throw new Error('finalize-sitemap: sitemap chunks contain no URLs.');
  }

  fs.writeFileSync(destination, formatUrlset(deduped), 'utf8');

  for (const name of fs.readdirSync(distDir)) {
    if (name === 'sitemap.xml' || name === 'sitemap.xsl') continue;
    if (/^sitemap/i.test(name)) fs.unlinkSync(path.join(distDir, name));
  }

  console.log(`Sitemap finalized: ${urlCount} URLs → dist/sitemap.xml`);
  return { urlCount };
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isCli) {
  try {
    finalizeSitemap();
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
