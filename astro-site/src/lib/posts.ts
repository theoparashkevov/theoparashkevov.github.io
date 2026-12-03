import { getCollection, type CollectionEntry } from 'astro:content';
import { dateLocale, defaultLang, localizedPath, type Lang } from '../i18n/utils';

export type Post = CollectionEntry<'blog'>;

/**
 * A post resolved for a specific language. `slug` is always the English
 * post id (used in URLs); `translationFallback` is true when the requested
 * language has no translation and the English original is served.
 */
export interface LocalizedPost {
  post: Post;
  slug: string;
  translationFallback: boolean;
}

function isDraft(post: Post): boolean {
  return post.data.draft;
}

/** English posts: collection entries at the root of the collection (no language folder). */
async function getEnglishPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', (entry) => !isDraft(entry) && !entry.id.includes('/'));
  return sortByDateDesc(posts);
}

/**
 * All published posts resolved for a language. Translations live in
 * src/content/blog/<lang>/ with the same filename as the English original.
 * Posts without a translation fall back to English and are flagged.
 */
export async function getLocalizedPosts(lang: Lang = defaultLang): Promise<LocalizedPost[]> {
  const english = await getEnglishPosts();
  if (lang === defaultLang) {
    return english.map((post) => ({ post, slug: post.id, translationFallback: false }));
  }

  const translations = await getCollection(
    'blog',
    (entry) => !isDraft(entry) && entry.id.startsWith(`${lang}/`)
  );
  const bySlug = new Map(translations.map((entry) => [entry.id.slice(lang.length + 1), entry]));

  return english.map((post) => {
    const translated = bySlug.get(post.id);
    return translated
      ? { post: translated, slug: post.id, translationFallback: false }
      : { post, slug: post.id, translationFallback: true };
  });
}

export async function getPublishedPosts(): Promise<Post[]> {
  return getEnglishPosts();
}

export function sortByDateDesc(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export function postUrl(post: Pick<Post, 'id'>, lang: Lang = defaultLang): string {
  const slug = post.id.includes('/') ? post.id.slice(post.id.indexOf('/') + 1) : post.id;
  return localizedPath(lang, `/blog/${slug}/`);
}

export function formatDate(
  date: Date,
  style: 'long' | 'short' = 'long',
  lang: Lang = defaultLang
): string {
  return date.toLocaleDateString(dateLocale[lang], {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function readingTime(markdown: string | undefined, wordsPerMinute = 220): number {
  if (!markdown) return 1;
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_>`[\]()!-]/g, ' ');
  // CJK scripts have no whitespace between words: count characters separately
  const cjkChars = (text.match(/[一-鿿぀-ヿ가-힯]/g) ?? []).length;
  const words = text
    .replace(/[一-鿿぀-ヿ가-힯]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = words / wordsPerMinute + cjkChars / 400;
  return Math.max(1, Math.round(minutes));
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getCategories(posts: Post[]): { name: string; slug: string; count: number }[] {
  const bySlug = new Map<string, { name: string; slug: string; count: number }>();
  for (const post of posts) {
    const seen = new Set<string>();
    for (const category of post.data.categories) {
      const slug = slugify(category);
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      const entry = bySlug.get(slug);
      if (entry) entry.count += 1;
      else bySlug.set(slug, { name: category, slug, count: 1 });
    }
  }
  return [...bySlug.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function transitionName(kind: 'title' | 'hero' | 'meta' | 'card', id: string): string {
  return `post-${kind}-${slugify(id)}`;
}
