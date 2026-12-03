import { slugify, type LocalizedPost } from '../../lib/posts';
import { defaultLang, localizedPath, type Lang } from '../../i18n/utils';

export interface Tag {
  name: string;
  slug: string;
  count: number;
}

export function getTagList(items: LocalizedPost[]): Tag[] {
  const bySlug = new Map<string, Tag>();
  for (const item of items) {
    const seen = new Set<string>();
    for (const tag of item.post.data.tags) {
      const slug = slugify(tag);
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      const entry = bySlug.get(slug);
      if (entry) entry.count += 1;
      else bySlug.set(slug, { name: tag, slug, count: 1 });
    }
  }
  return [...bySlug.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function postsWithTag(items: LocalizedPost[], slug: string): LocalizedPost[] {
  return items.filter((item) => item.post.data.tags.some((tag) => slugify(tag) === slug));
}

export function tagUrl(slug: string, lang: Lang = defaultLang): string {
  return localizedPath(lang, `/blog/tag/${slug}/`);
}
