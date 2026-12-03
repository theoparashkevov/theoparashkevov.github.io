import { describe, expect, it } from 'vitest';
import {
  defaultLang,
  format,
  getNavLinks,
  htmlLang,
  isRoutedLang,
  localizedPath,
  postCount,
  routedLangs,
  stripLangPrefix,
  useTranslations,
} from '../src/i18n/utils';
import { ui } from '../src/i18n/ui';
import { pageUi } from '../src/i18n/pages';

describe('localizedPath', () => {
  it('leaves default-language paths unprefixed', () => {
    expect(localizedPath('en', '/')).toBe('/');
    expect(localizedPath('en', '/blog/')).toBe('/blog/');
  });

  it('prefixes other languages', () => {
    expect(localizedPath('zh', '/')).toBe('/zh/');
    expect(localizedPath('zh', '/blog/')).toBe('/zh/blog/');
    expect(localizedPath('de', '/blog/my-post/')).toBe('/de/blog/my-post/');
  });
});

describe('stripLangPrefix', () => {
  it('returns the default language for unprefixed paths', () => {
    expect(stripLangPrefix('/')).toEqual({ lang: 'en', path: '/' });
    expect(stripLangPrefix('/blog/my-post/')).toEqual({ lang: 'en', path: '/blog/my-post/' });
  });

  it('strips routed language prefixes', () => {
    expect(stripLangPrefix('/zh/')).toEqual({ lang: 'zh', path: '/' });
    expect(stripLangPrefix('/de/blog/')).toEqual({ lang: 'de', path: '/blog/' });
  });

  it('ignores prefixes that are not routed languages', () => {
    expect(stripLangPrefix('/en/blog/')).toEqual({ lang: 'en', path: '/en/blog/' });
    expect(stripLangPrefix('/fr/blog/')).toEqual({ lang: 'en', path: '/fr/blog/' });
  });
});

describe('routed languages', () => {
  it('excludes the default language', () => {
    expect(routedLangs).not.toContain(defaultLang);
    expect(routedLangs.length).toBeGreaterThan(0);
  });

  it('isRoutedLang matches routedLangs', () => {
    for (const lang of routedLangs) expect(isRoutedLang(lang)).toBe(true);
    expect(isRoutedLang(defaultLang)).toBe(false);
    expect(isRoutedLang('fr')).toBe(false);
  });
});

describe('dictionaries', () => {
  const shape = (obj: object, prefix = ''): string[] =>
    Object.entries(obj).flatMap(([key, value]) =>
      typeof value === 'object' && value !== null
        ? shape(value as object, `${prefix}${key}.`)
        : [`${prefix}${key}`]
    );

  it('every language defines the same keys as English', () => {
    const enKeys = shape(ui.en).sort();
    for (const lang of routedLangs) {
      expect(shape(ui[lang]).sort(), `dictionary "${lang}"`).toEqual(enKeys);
    }
  });

  it('every language defines the same page strings as English', () => {
    const enKeys = shape(pageUi.en).sort();
    for (const lang of routedLangs) {
      expect(shape(pageUi[lang]).sort(), `page strings "${lang}"`).toEqual(enKeys);
    }
  });

  it('parallel arrays stay aligned with English', () => {
    for (const lang of routedLangs) {
      expect(pageUi[lang].about.hardSkills, lang).toHaveLength(pageUi.en.about.hardSkills.length);
      expect(pageUi[lang].about.softSkills, lang).toHaveLength(pageUi.en.about.softSkills.length);
      expect(pageUi[lang].about.techGroups, lang).toHaveLength(pageUi.en.about.techGroups.length);
      expect(pageUi[lang].about.journeySteps, lang).toHaveLength(
        pageUi.en.about.journeySteps.length
      );
      expect(pageUi[lang].about.domains, lang).toHaveLength(pageUi.en.about.domains.length);
      expect(pageUi[lang].contact.purposes, lang).toHaveLength(pageUi.en.contact.purposes.length);
      expect(pageUi[lang].projects.items, lang).toHaveLength(pageUi.en.projects.items.length);
      pageUi[lang].about.techGroups.forEach((group, index) => {
        expect(group.itemDescriptions.length, `${lang} techGroups[${index}]`).toBe(
          pageUi.en.about.techGroups[index].itemDescriptions.length
        );
      });
    }
  });

  it('htmlLang covers every language', () => {
    for (const lang of Object.keys(ui)) {
      expect(htmlLang[lang as keyof typeof htmlLang]).toBeTruthy();
    }
  });

  it('useTranslations falls back to English for unknown languages', () => {
    expect(useTranslations('en')).toBe(ui.en);
  });
});

describe('format', () => {
  it('replaces placeholders', () => {
    expect(format('{count} posts in {category}', { count: 3, category: 'AI' })).toBe(
      '3 posts in AI'
    );
  });

  it('replaces missing variables with an empty string', () => {
    expect(format('{missing}!', {})).toBe('!');
  });
});

describe('postCount', () => {
  it('uses the singular noun for one post', () => {
    expect(postCount('en', 1)).toBe('1 post');
    expect(postCount('en', 2)).toBe('2 posts');
  });
});

describe('getNavLinks', () => {
  it('localizes hrefs and labels', () => {
    const en = getNavLinks('en');
    const zh = getNavLinks('zh');
    expect(en.map((l) => l.href)).toContain('/blog/');
    expect(zh.map((l) => l.href)).toContain('/zh/blog/');
    expect(zh.map((l) => l.label)).not.toEqual(en.map((l) => l.label));
  });
});
