import { getCategories, slugify, type LocalizedPost } from '../../lib/posts';
import { defaultLang, localizedPath, type Lang } from '../../i18n/utils';

export interface Category {
  name: string;
  slug: string;
  count: number;
}

const ACRONYMS = new Set([
  'ai',
  'ml',
  'llm',
  'nlp',
  'api',
  'c',
  'cv',
  'ci',
  'cd',
  'sql',
  'aws',
  'gpu',
]);

export function categoryLabel(name: string): string {
  if (name !== name.toLowerCase()) return name;
  return name
    .split(/(\s+|-)/)
    .map((part) =>
      ACRONYMS.has(part) ? part.toUpperCase() : part.charAt(0).toUpperCase() + part.slice(1)
    )
    .join('');
}

export function getCategoryList(items: LocalizedPost[]): Category[] {
  const merged = new Map<string, Category>();
  for (const { name, slug } of getCategories(items.map((item) => item.post))) {
    if (!slug) continue;
    const existing = merged.get(slug);
    if (!existing) {
      merged.set(slug, { name, slug, count: postsInCategory(items, slug).length });
    } else if (existing.name === existing.name.toLowerCase() && name !== name.toLowerCase()) {
      existing.name = name;
    }
  }
  return [...merged.values()]
    .map((category) => ({ ...category, name: categoryLabel(category.name) }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function postsInCategory(items: LocalizedPost[], slug: string): LocalizedPost[] {
  return items.filter((item) =>
    item.post.data.categories.some((category) => slugify(category) === slug)
  );
}

export function categoryUrl(slug: string, lang: Lang = defaultLang): string {
  return localizedPath(lang, `/blog/category/${slug}/`);
}

export function groupByYear(items: LocalizedPost[]): { year: number; posts: LocalizedPost[] }[] {
  const groups = new Map<number, LocalizedPost[]>();
  for (const item of items) {
    const year = item.post.data.pubDate.getUTCFullYear();
    const bucket = groups.get(year);
    if (bucket) bucket.push(item);
    else groups.set(year, [item]);
  }
  return [...groups.entries()].sort(([a], [b]) => b - a).map(([year, posts]) => ({ year, posts }));
}
