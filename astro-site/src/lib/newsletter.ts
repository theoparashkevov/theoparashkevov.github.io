import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLang, localizedPath, type Lang } from '../i18n/utils';

export type Edition = CollectionEntry<'newsletter'>;

/**
 * All editions, newest first. Editions live under
 * src/content/newsletter/en/ (English-only content); the URL-safe id is the
 * collection id without that language prefix (YYYY-MM-DD).
 */
export async function getEditions(): Promise<Edition[]> {
  const editions = await getCollection('newsletter');
  return [...editions].sort((a, b) => editionId(b).localeCompare(editionId(a)));
}

export function editionId(edition: Pick<Edition, 'id'>): string {
  return edition.id.replace(/^en\//, '');
}

export function editionUrl(edition: Pick<Edition, 'id'>, lang: Lang = defaultLang): string {
  return localizedPath(lang, `/newsletter/${editionId(edition)}/`);
}

/**
 * The digest files carry their display title as the body's first H1
 * ('# AI & Computer Science Digest — 2026-12-10'); fall back to the id.
 */
export function editionTitle(edition: Pick<Edition, 'id' | 'body'>): string {
  const heading = /^#\s+(.+)$/m.exec(edition.body ?? '');
  return heading?.[1]?.trim() || editionId(edition);
}
