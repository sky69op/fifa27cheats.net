import type { BlogPost } from '../../i18n/types';

export type BlogBlock =
  | { type: 'h2' | 'h3' | 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'cta'; title: string; text: string; href: string }
  | { type: 'figure'; src: string; alt: string; caption?: string; width?: number; height?: number };

export interface BlogPostFull extends BlogPost {
  featured?: boolean;
  author?: string;
  /** Exact `<title>` / og:title when set (no brand suffix). */
  metaTitle?: string;
  /** Meta description when it differs from card excerpt. */
  metaDescription?: string;
  /** Comma-separated article keywords for the keywords meta tag. */
  keywords?: string;
  /** ISO date when the article was last updated. Falls back to `date`. */
  updated?: string;
  /** Sidebar related guides, in priority order, before same-category fill. */
  relatedSlugs?: string[];
  /** Hides the HWID purchase button on pages that must not recommend it. */
  suppressHwidCta?: boolean;
  /** Hero/card/social image alt from editorial package. */
  imageAlt?: string;
  body: BlogBlock[];
}
