import type { IconName } from '../Icon.astro';
import { usePageTranslations, type Lang } from '../../i18n/utils';

export interface Project {
  name: string;
  description: string;
  icon: IconName;
  tags: string[];
  url?: string;
}

// Structural data only; names and descriptions come from the dictionaries
// (src/i18n/pages.ts) in the same order. Tags stay English as tech keywords.
const PROJECT_STRUCTURE: { icon: IconName; tags: string[]; url?: string }[] = [
  {
    icon: 'sparkles',
    tags: ['Linear programming', 'Neural networks', 'MRP/ERP'],
  },
  {
    icon: 'users',
    tags: ['Python', 'Healthcare', 'Data analytics'],
    url: 'https://referendo.com',
  },
  {
    icon: 'book',
    tags: ['Python', 'Education'],
    url: 'https://theoparashkevov.github.io/python-learning-materials/',
  },
  {
    icon: 'code',
    tags: ['C/C++', 'Linux', 'Telegram'],
    url: 'https://github.com/theoparashkevov/TelegramBot-C-CPP',
  },
];

export function getProjects(lang: Lang): Project[] {
  const items = usePageTranslations(lang).projects.items;
  return PROJECT_STRUCTURE.map((structure, index) => ({
    ...structure,
    name: items[index].name,
    description: items[index].description,
  }));
}

export function displayUrl(url: string): string {
  const { hostname, pathname } = new URL(url);
  return `${hostname.replace(/^www\./, '')}${pathname.replace(/\/$/, '')}`;
}
