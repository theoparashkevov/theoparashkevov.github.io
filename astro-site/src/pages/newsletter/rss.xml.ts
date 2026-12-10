import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_URL, SITE_TITLE, AUTHOR } from '../../consts';
import { editionTitle, editionUrl, getEditions } from '../../lib/newsletter';

export async function GET(context: APIContext) {
  const site = context.site ?? new URL(SITE_URL);
  const editions = await getEditions();
  const feedUrl = new URL('/newsletter/rss.xml', site).href;
  const latest = editions[0]?.data.date;

  return rss({
    title: `${SITE_TITLE} — AI Newsletter`,
    description: 'A daily, automatically generated digest of AI news and research papers.',
    site,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: [
      '<language>en</language>',
      `<atom:link href="${feedUrl}" rel="self" type="application/rss+xml"/>`,
      latest ? `<lastBuildDate>${latest.toUTCString()}</lastBuildDate>` : '',
    ].join(''),
    items: editions.map((edition) => ({
      title: editionTitle(edition),
      description: [
        edition.data.news_count !== undefined ? `${edition.data.news_count} news` : '',
        edition.data.papers_count !== undefined ? `${edition.data.papers_count} papers` : '',
      ]
        .filter(Boolean)
        .join(' · '),
      pubDate: edition.data.date,
      link: editionUrl(edition),
      author: `${AUTHOR.email} (${AUTHOR.name})`,
    })),
  });
}
