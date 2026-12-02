import type { BlogBlock, BlogPostFull } from '../types';

export const ROUTES = {
  cheats: '/cheats/',
  cloudDma: '/cloud-dma/',
  skin: '/skin-changer/',
  hwid: '/hwid-spoofer/',
  products: '/products/',
  faq: '/faq/',
  support: '/support/',
  blog: (slug: string) => `/blog/${slug}/`,
} as const;

type ArticleInput = Omit<BlogPostFull, 'body' | 'readTime'> & {
  body: BlogBlock[];
  words?: number;
};

export function estimateReadTime(blocks: BlogBlock[]): string {
  let words = 0;
  for (const b of blocks) {
    if (b.type === 'p' || b.type === 'h2' || b.type === 'h3') words += b.text.split(/\s+/).length;
    if (b.type === 'ul') words += b.items.join(' ').split(/\s+/).length;
    if (b.type === 'table') words += b.rows.flat().join(' ').split(/\s+/).length;
    if (b.type === 'cta') words += `${b.title} ${b.text}`.split(/\s+/).length;
    if (b.type === 'figure') words += `${b.alt} ${b.caption ?? ''}`.split(/\s+/).length;
  }
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export function article(input: ArticleInput): BlogPostFull {
  const { words: _w, ...rest } = input;
  return {
    ...rest,
    image: input.image,
    imageWidth: input.imageWidth ?? 1600,
    imageHeight: input.imageHeight ?? 900,
    readTime: estimateReadTime(input.body),
  };
}

export function p(text: string): BlogBlock {
  return { type: 'p', text };
}

export function h2(text: string): BlogBlock {
  return { type: 'h2', text };
}

export function h3(text: string): BlogBlock {
  return { type: 'h3', text };
}

export function ul(items: string[]): BlogBlock {
  return { type: 'ul', items };
}

export function table(headers: string[], rows: string[][]): BlogBlock {
  return { type: 'table', headers, rows };
}

export function figure(
  src: string,
  alt: string,
  caption?: string,
  width?: number,
  height?: number,
): BlogBlock {
  return { type: 'figure', src, alt, caption, width, height };
}

export function cta(title: string, text: string, href: string): BlogBlock {
  return { type: 'cta', title, text, href };
}
