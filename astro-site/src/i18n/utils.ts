import { ui, type UiStrings } from './ui';
import { pageUi, type PageStrings } from './pages';

/**
 * Language configuration and helpers. English is the default language and
 * lives at unprefixed URLs; other languages are prefixed (/zh/, /de/).
 * Must stay in sync with the `i18n` block in astro.config.mjs. See ADR-0013.
 */
export const languages = ['en', 'zh', 'de'] as const;
export type Lang = (typeof languages)[number];

export const defaultLang: Lang = 'en';

/** Languages that get their own route tree under src/pages/[lang]/. */
export const routedLangs = languages.filter((l) => l !== defaultLang) as Lang[];

/** Human-readable names, shown in the language switcher. */
export const languageNames: Record<Lang, string> = {
  en: 'English',
  zh: '中文',
  de: 'Deutsch',
};

/** Value for the <html lang> attribute. */
export const htmlLang: Record<Lang, string> = {
  en: 'en',
  zh: 'zh-CN',
  de: 'de',
};

/** Open Graph locale codes. */
export const ogLocale: Record<Lang, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  de: 'de_DE',
};

/** BCP 47 tags for date formatting. */
export const dateLocale: Record<Lang, string> = {
  en: 'en-US',
  zh: 'zh-CN',
  de: 'de-DE',
};

export function isRoutedLang(value: string): value is Lang {
  return (routedLangs as readonly string[]).includes(value);
}

/** Get the UI strings for a language. */
export function useTranslations(lang: Lang): UiStrings {
  return ui[lang] ?? ui[defaultLang];
}

/** Get the About/Contact/Projects page strings for a language. */
export function usePageTranslations(lang: Lang): PageStrings {
  return pageUi[lang] ?? pageUi[defaultLang];
}

/**
 * Build the URL path for a page in a given language.
 * English paths are unprefixed; other languages are prefixed: /zh/blog/.
 * `path` must start with '/' and end with '/'.
 */
export function localizedPath(lang: Lang, path: string): string {
  if (lang === defaultLang) {
    return path;
  }
  return path === '/' ? `/${lang}/` : `/${lang}${path}`;
}

/**
 * Strip a leading language prefix from a pathname, returning the language
 * found (if any) and the remaining unprefixed path. Used by the language
 * switcher and hreflang generation to link between language variants.
 */
export function stripLangPrefix(pathname: string): { lang: Lang; path: string } {
  const match = pathname.match(/^\/([a-z]{2})(\/|$)/);
  if (match && isRoutedLang(match[1])) {
    const rest = pathname.slice(match[1].length + 1);
    return { lang: match[1], path: rest === '' ? '/' : rest };
  }
  return { lang: defaultLang, path: pathname };
}

/** Replace {placeholder} tokens in a dictionary string. */
export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ''));
}

/** "3 posts" / "1 post" style counts, using the dictionary's nouns. */
export function postCount(lang: Lang, count: number): string {
  const t = useTranslations(lang);
  return `${count} ${count === 1 ? t.common.post : t.common.posts}`;
}

const NAV_ITEMS = [
  { path: '/', key: 'home' },
  { path: '/blog/', key: 'blog' },
  { path: '/projects/', key: 'projects' },
  { path: '/open-source/', key: 'openSource' },
  { path: '/publications/', key: 'publications' },
  { path: '/about/', key: 'about' },
  { path: '/contact/', key: 'contact' },
] as const;

/** Localized main-navigation links. */
export function getNavLinks(lang: Lang): { href: string; label: string }[] {
  const t = useTranslations(lang);
  return NAV_ITEMS.map((item) => ({
    href: localizedPath(lang, item.path),
    label: t.nav[item.key],
  }));
}
