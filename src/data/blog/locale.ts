import type { SiteLocale } from '../../i18n/locales';
import type { BlogPostFull } from './types';
import { enBlogArticles } from './posts/en-articles';

function sortBlogPosts(posts: BlogPostFull[]): BlogPostFull[] {
  return posts;
}

export function getBlogPostsForLocale(_locale: SiteLocale): BlogPostFull[] {
  return sortBlogPosts(enBlogArticles);
}

export function getBlogPost(slug: string, locale: SiteLocale): BlogPostFull | undefined {
  return getBlogPostsForLocale(locale).find((p) => p.slug === slug);
}
