import type { IconName } from '../Icon.astro';
import { usePageTranslations, type Lang } from '../../i18n/utils';

export type LocalIconName =
  | 'database'
  | 'chart'
  | 'layers'
  | 'message'
  | 'puzzle'
  | 'search'
  | 'eye'
  | 'cloud'
  | 'git-branch'
  | 'terminal'
  | 'globe'
  | 'box'
  | 'cpu'
  | 'languages'
  | 'award'
  | 'shield'
  | 'smile';

export type AboutIconName = IconName | LocalIconName;

export interface SectionLink {
  id: string;
  label: string;
}

export function getSections(lang: Lang): SectionLink[] {
  const t = usePageTranslations(lang).about;
  return [
    { id: 'skills', label: t.nav.skills },
    { id: 'stack', label: t.nav.stack },
    { id: 'journey', label: t.nav.journey },
    { id: 'certifications', label: t.nav.certifications },
    { id: 'background', label: t.nav.background },
    { id: 'whats-next', label: t.nav.whatsNext },
  ];
}

export interface Skill {
  title: string;
  icon: AboutIconName;
  description: string;
}

const HARD_SKILL_ICONS: AboutIconName[] = ['sparkles', 'code', 'layers', 'database', 'chart'];
const SOFT_SKILL_ICONS: AboutIconName[] = [
  'message',
  'users',
  'puzzle',
  'search',
  'graduation-cap',
];

export function getHardSkills(lang: Lang): Skill[] {
  return usePageTranslations(lang).about.hardSkills.map((skill, index) => ({
    ...skill,
    icon: HARD_SKILL_ICONS[index],
  }));
}

export function getSoftSkills(lang: Lang): Skill[] {
  return usePageTranslations(lang).about.softSkills.map((skill, index) => ({
    ...skill,
    icon: SOFT_SKILL_ICONS[index],
  }));
}

export const LANGUAGES_AND_FRAMEWORKS = [
  'Python',
  'Java',
  'C++',
  'SQL',
  'TensorFlow',
  'PyTorch',
  'Scikit-learn',
];

export interface Tech {
  name: string;
  description: string;
  icon: string;
}

export interface TechGroup {
  title: string;
  icon: AboutIconName;
  summary: string;
  items: Tech[];
}

const DEVICON_RAW = 'https://raw.githubusercontent.com/devicons/devicon/master/icons';
const DEVICON_CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';

// Structural data only; titles, summaries and item descriptions come from the
// dictionaries (src/i18n/pages.ts) in the same order.
const TECH_GROUP_STRUCTURE: {
  icon: AboutIconName;
  items: { name: string; icon: string }[];
}[] = [
  {
    icon: 'chart',
    items: [
      { name: 'Python', icon: `${DEVICON_RAW}/python/python-original.svg` },
      { name: 'Pandas', icon: `${DEVICON_CDN}/pandas/pandas-original-wordmark.svg` },
      { name: 'NumPy', icon: `${DEVICON_CDN}/numpy/numpy-original.svg` },
      {
        name: 'Scikit-learn',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg',
      },
    ],
  },
  {
    icon: 'sparkles',
    items: [
      { name: 'OpenAI', icon: '/assets/img/tech/openai.png' },
      { name: 'LangChain', icon: 'https://cdn.simpleicons.org/langchain' },
      { name: 'Ollama', icon: `${DEVICON_CDN}/ollama/ollama-original.svg` },
      { name: 'Hugging Face', icon: 'https://cdn.simpleicons.org/huggingface' },
    ],
  },
  {
    icon: 'chart',
    items: [
      { name: 'PyTorch', icon: `${DEVICON_CDN}/pytorch/pytorch-original.svg` },
      { name: 'TensorFlow', icon: `${DEVICON_CDN}/tensorflow/tensorflow-original.svg` },
      { name: 'XGBoost', icon: '/assets/img/tech/xgboost.png' },
      { name: 'MLflow', icon: 'https://cdn.simpleicons.org/mlflow' },
      { name: 'Whisper ASR', icon: '/assets/img/tech/whisper.png' },
    ],
  },
  {
    icon: 'layers',
    items: [
      { name: 'FastAPI', icon: `${DEVICON_CDN}/fastapi/fastapi-original.svg` },
      { name: 'gRPC', icon: 'https://www.vectorlogo.zone/logos/grpcio/grpcio-icon.svg' },
      { name: 'Socket.IO', icon: `${DEVICON_CDN}/socketio/socketio-original.svg` },
    ],
  },
  {
    icon: 'globe',
    items: [
      { name: 'Django', icon: `${DEVICON_CDN}/django/django-plain.svg` },
      { name: 'Selenium', icon: `${DEVICON_CDN}/selenium/selenium-original.svg` },
      { name: 'HTML5', icon: `${DEVICON_CDN}/html5/html5-original-wordmark.svg` },
      { name: 'CSS3', icon: `${DEVICON_CDN}/css3/css3-original-wordmark.svg` },
      { name: 'TypeScript', icon: `${DEVICON_CDN}/typescript/typescript-original.svg` },
      {
        name: 'Chromium',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Google_Chrome_icon_%28February_2022%29.svg',
      },
    ],
  },
  {
    icon: 'cpu',
    items: [
      { name: 'C', icon: `${DEVICON_RAW}/c/c-original.svg` },
      { name: 'C++', icon: `${DEVICON_RAW}/cplusplus/cplusplus-original.svg` },
    ],
  },
  {
    icon: 'git-branch',
    items: [
      { name: 'Git', icon: 'https://www.vectorlogo.zone/logos/git-scm/git-scm-icon.svg' },
      { name: 'GitHub', icon: `${DEVICON_CDN}/github/github-original-wordmark.svg` },
    ],
  },
  {
    icon: 'git-branch',
    items: [
      { name: 'GitHub Actions', icon: `${DEVICON_CDN}/githubactions/githubactions-original.svg` },
      { name: 'Kubernetes', icon: `${DEVICON_CDN}/kubernetes/kubernetes-original.svg` },
      { name: 'Nginx', icon: `${DEVICON_CDN}/nginx/nginx-original.svg` },
      { name: 'Forgejo', icon: 'https://cdn.simpleicons.org/forgejo' },
    ],
  },
  {
    icon: 'box',
    items: [
      { name: 'k3s', icon: '/assets/img/tech/k3s.png' },
      { name: 'containerd', icon: '/assets/img/tech/containerd.png' },
      { name: 'Proxmox VE', icon: '/assets/img/tech/proxmox.png' },
      { name: 'MetalLB', icon: '/assets/img/tech/metallb.png' },
      { name: 'CoreDNS', icon: '/assets/img/tech/coredns.png' },
      { name: 'OpenVPN', icon: 'https://cdn.simpleicons.org/openvpn' },
      { name: 'Let’s Encrypt', icon: 'https://cdn.simpleicons.org/letsencrypt' },
      { name: 'Harbor', icon: '/assets/img/tech/harbor.png' },
    ],
  },
  {
    icon: 'briefcase',
    items: [
      { name: 'Microsoft 365', icon: '/assets/img/tech/microsoft365.png' },
      { name: 'Microsoft Teams', icon: '/assets/img/tech/teams.png' },
      { name: 'Active Directory', icon: `${DEVICON_CDN}/azure/azure-original.svg` },
      { name: 'OPC UA', icon: '/assets/img/tech/opc.png' },
      { name: 'SAP', icon: 'https://cdn.simpleicons.org/sap' },
      { name: 'AutoCAD', icon: 'https://cdn.simpleicons.org/autocad' },
    ],
  },
  {
    icon: 'terminal',
    items: [
      { name: 'Go', icon: `${DEVICON_CDN}/go/go-original.svg` },
      { name: 'fish', icon: `${DEVICON_CDN}/fish/fish-original.svg` },
      { name: 'VS Code', icon: `${DEVICON_CDN}/vscode/vscode-original.svg` },
      { name: 'Neovim', icon: `${DEVICON_CDN}/neovim/neovim-original.svg` },
      { name: 'Emacs', icon: `${DEVICON_CDN}/emacs/emacs-original.svg` },
      { name: 'Herdr', icon: '/assets/img/tech/herdr.png' },
    ],
  },
  {
    icon: 'database',
    items: [
      { name: 'PostgreSQL', icon: `${DEVICON_RAW}/postgresql/postgresql-original-wordmark.svg` },
      { name: 'MySQL', icon: `${DEVICON_RAW}/mysql/mysql-original-wordmark.svg` },
      { name: 'Snowflake', icon: 'https://cdn.simpleicons.org/snowflake/29B5E8' },
    ],
  },
  {
    icon: 'cloud',
    items: [
      {
        name: 'AWS',
        icon: `${DEVICON_RAW}/amazonwebservices/amazonwebservices-original.svg`,
      },
    ],
  },
  {
    icon: 'box',
    items: [
      { name: 'Docker', icon: `${DEVICON_RAW}/docker/docker-original-wordmark.svg` },
      { name: 'QEMU', icon: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Qemu_logo.svg' },
      {
        name: 'VirtualBox',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Virtualbox_logo.png',
      },
    ],
  },
  {
    icon: 'terminal',
    items: [
      { name: 'Linux', icon: `${DEVICON_CDN}/linux/linux-original.svg` },
      { name: 'Debian', icon: `${DEVICON_CDN}/debian/debian-original-wordmark.svg` },
      { name: 'Bash', icon: `${DEVICON_CDN}/bash/bash-original.svg` },
      { name: 'CMake', icon: `${DEVICON_CDN}/cmake/cmake-original.svg` },
      { name: 'GCC', icon: `${DEVICON_CDN}/gcc/gcc-original.svg` },
      { name: 'SSH', icon: `${DEVICON_CDN}/ssh/ssh-original-wordmark.svg` },
    ],
  },
];

export function getTechGroups(lang: Lang): TechGroup[] {
  const groups = usePageTranslations(lang).about.techGroups;
  return TECH_GROUP_STRUCTURE.map((structure, index) => ({
    icon: structure.icon,
    title: groups[index].title,
    summary: groups[index].summary,
    items: structure.items.map((item, itemIndex) => ({
      ...item,
      description: groups[index].itemDescriptions[itemIndex],
    })),
  }));
}

export interface JourneyPerson {
  name: string;
  href: string;
}

export interface JourneyStep {
  kind: 'education' | 'experience';
  /** Start year, used for sorting the timeline and the CV. */
  start: number;
  /** End year; undefined means the role is ongoing ("Present"). */
  end?: number;
  /** Pinned to the top of the newest-first order (the primary current role). */
  pinned?: boolean;
  label: string;
  title: string;
  place: string;
  placeHref?: string;
  image?: { src: string; alt: string } | { src: string; alt: string }[];
  icon: AboutIconName;
  body: string[];
  highlights?: string[];
  people?: JourneyPerson[];
}

// Structural data only; labels, titles, places, bodies, highlights and image
// alts come from the dictionaries (src/i18n/pages.ts) in the same order.
const JOURNEY_STRUCTURE: {
  kind: 'education' | 'experience';
  start: number;
  end?: number;
  pinned?: boolean;
  icon: AboutIconName;
  images?: string[];
  placeHref?: string;
  people?: JourneyPerson[];
}[] = [
  {
    kind: 'education',
    start: 2010,
    end: 2015,
    icon: 'graduation-cap',
    images: ['/assets/img/deutsche-schule-ruse.jpg'],
  },
  { kind: 'education', start: 2015, end: 2016, icon: 'languages', images: ['/assets/img/SEU.jpg'] },
  { kind: 'experience', start: 2019, end: 2020, icon: 'code', images: ['/assets/img/SEU.jpg'] },
  {
    kind: 'experience',
    start: 2019,
    end: 2020,
    icon: 'briefcase',
    images: ['/assets/img/companies/microsoft.svg'],
  },
  {
    kind: 'education',
    start: 2016,
    end: 2021,
    icon: 'graduation-cap',
    images: ['/assets/img/SEU.jpg'],
  },
  {
    kind: 'experience',
    start: 2020,
    end: 2022,
    icon: 'terminal',
    images: ['/assets/img/companies/clusterdesktop.png'],
  },
  {
    kind: 'experience',
    start: 2021,
    end: 2022,
    icon: 'code',
    images: ['/assets/img/companies/incess.png'],
  },
  {
    kind: 'experience',
    start: 2022,
    end: 2024,
    icon: 'briefcase',
    images: ['/assets/img/companies/b-eye.png'],
    placeHref: 'https://b-eye.com/',
  },
  {
    kind: 'experience',
    start: 2024,
    icon: 'users',
    images: ['/assets/img/companies/b-eye.png'],
    placeHref: 'https://b-eye.com/',
  },
  {
    kind: 'experience',
    start: 2022,
    end: 2023,
    icon: 'briefcase',
    images: ['/assets/img/consulting/edwards.png'],
    placeHref: 'https://www.edwards.com/',
    people: [
      {
        name: 'Anique Tahir',
        href: 'https://www.linkedin.com/in/anique-tahir-cdmp-cscp-30160251/',
      },
      { name: 'Zuzana Sislerova', href: 'https://www.linkedin.com/in/zuzanasislerova/' },
      { name: 'Eric Park', href: 'https://www.linkedin.com/in/eric-park-mba-cpim-44974b70/' },
      { name: 'Nathan Yun', href: 'https://www.linkedin.com/in/nathan-yun-536482b/' },
    ],
  },
  {
    kind: 'experience',
    start: 2022,
    end: 2023,
    icon: 'briefcase',
    images: ['/assets/img/consulting/astrazeneca.png', '/assets/img/consulting/msd.png'],
  },
  {
    kind: 'experience',
    icon: 'briefcase',
    start: 2024,
    end: 2024,
    images: ['/assets/img/consulting/valmet.png'],
    placeHref: 'https://www.valmet.com/',
    people: [
      { name: 'Joonas Pulkkinen', href: 'https://www.linkedin.com/in/joonas-pulkkinen-991703140/' },
      { name: 'Olli Luukkonen', href: 'https://www.linkedin.com/in/olli-luukkonen-2aa2442/' },
    ],
  },
  {
    kind: 'experience',
    icon: 'briefcase',
    start: 2025,
    end: 2026,
    images: ['/assets/img/consulting/merck.png'],
    placeHref: 'https://www.merckgroup.com/en',
    people: [
      {
        name: 'Maximilian Schön',
        href: 'https://www.linkedin.com/in/maximilian-sch%C3%B6n-457a4885/',
      },
      { name: 'Rolf Roth', href: 'https://www.linkedin.com/in/dr-rolf-roth-b7729763/' },
      { name: 'Andreas Lehmann', href: 'https://www.linkedin.com/in/andreas-lehmann-18a70aa6/' },
    ],
  },
  {
    kind: 'experience',
    icon: 'briefcase',
    start: 2026,
    end: 2026,
    images: ['/assets/img/consulting/novocure.png'],
    placeHref: 'https://www.novocure.com/',
    people: [
      { name: 'Saida Ibraeva', href: 'https://www.linkedin.com/in/saida-ibraeva/' },
      { name: 'Simon Ball', href: 'https://www.linkedin.com/in/simon-ball-92a30961/' },
      { name: 'Vilmos Szabó', href: 'https://www.linkedin.com/in/vilmos-szab%C3%B3-64929b224/' },
    ],
  },
  {
    kind: 'experience',
    icon: 'cpu',
    start: 2025,
    end: 2026,
    images: ['/assets/img/companies/fluxanalytics.png'],
    placeHref: 'https://www.fluxanalytics.ai/',
  },
  {
    kind: 'experience',
    icon: 'sparkles',
    start: 2026,
    pinned: true,
    images: ['/assets/img/companies/adesso.svg'],
    placeHref: 'https://www.adesso.bg/en/home/index-2.jsp',
  },
];

export function getJourney(lang: Lang): JourneyStep[] {
  const steps = usePageTranslations(lang).about.journeySteps;
  return JOURNEY_STRUCTURE.map((structure, index) => {
    const step = steps[index];
    const images = structure.images?.map((src, imageIndex) => ({
      src,
      alt: step.imageAlts[imageIndex] ?? '',
    }));
    return {
      kind: structure.kind,
      start: structure.start,
      end: structure.end,
      pinned: structure.pinned,
      icon: structure.icon,
      placeHref: structure.placeHref,
      people: structure.people,
      label: step.label,
      title: step.title,
      place: step.place,
      image: images && images.length === 1 ? images[0] : images,
      body: [...step.body],
      highlights: [...step.highlights],
    };
  });
}

export type JourneyOrder = 'newest' | 'oldest';

/**
 * Sorts journey steps by recency. `newest` puts the pinned primary current
 * role first, then the most recent start years (ongoing roles before ended
 * ones); `oldest` is the plain chronological order. Steps that share the
 * same dates keep their original relative order.
 */
export function sortJourney(steps: JourneyStep[], order: JourneyOrder): JourneyStep[] {
  const direction = order === 'newest' ? -1 : 1;
  return steps
    .map((step, index) => ({ step, index }))
    .sort(
      (a, b) =>
        (order === 'newest'
          ? Number(b.step.pinned ?? false) - Number(a.step.pinned ?? false)
          : 0) ||
        direction * (a.step.start - b.step.start) ||
        direction * ((a.step.end ?? Infinity) - (b.step.end ?? Infinity)) ||
        a.index - b.index
    )
    .map(({ step }) => step);
}

export interface CertificationCourse {
  title: string;
  href: string;
}

export interface Certification {
  title: string;
  issuer?: string;
  href?: string;
  courses?: CertificationCourse[];
}

export interface CertificationGroup {
  title: string;
  logo?: { src: string; alt: string };
  icon: AboutIconName;
  items: Certification[];
}

// Course and certificate names are proper nouns and stay in English;
// group titles and language levels come from the dictionaries.
const CERTIFICATION_STRUCTURE: (Omit<CertificationGroup, 'title' | 'items'> & {
  items: Certification[];
})[] = [
  {
    logo: { src: '/assets/img/ai.svg', alt: 'Artificial intelligence chip icon' },
    icon: 'sparkles',
    items: [
      {
        title: 'Deep Learning Specialization',
        issuer: 'DeepLearning.AI',
        href: 'https://www.coursera.org/account/accomplishments/specialization/certificate/MACTRCAXVALX',
        courses: [
          {
            title: 'Neural Networks and Deep Learning',
            href: 'https://www.coursera.org/account/accomplishments/verify/FD8HY2KD3T55?utm_source=link',
          },
          {
            title:
              'Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization',
            href: 'https://www.coursera.org/account/accomplishments/verify/C4M3ZQ33PMTK',
          },
          {
            title: 'Structuring Machine Learning Projects',
            href: 'https://www.coursera.org/account/accomplishments/certificate/6BP3V33D9TFX',
          },
          {
            title: 'Convolutional Neural Networks',
            href: 'https://www.coursera.org/account/accomplishments/certificate/3AEMV7WBXUUT',
          },
          {
            title: 'Sequence Models',
            href: 'https://www.coursera.org/account/accomplishments/certificate/ZNAKAYUTN3Z3',
          },
        ],
      },
      {
        title: 'Machine Learning',
        issuer: 'Stanford',
        href: 'https://www.coursera.org/account/accomplishments/certificate/DENPFNEAEPBV',
      },
    ],
  },
  {
    logo: {
      src: `${DEVICON_CDN}/amazonwebservices/amazonwebservices-original.svg`,
      alt: 'Amazon Web Services logo',
    },
    icon: 'cloud',
    items: [
      {
        title: 'AWS Cloud Fundamentals Specialization',
        issuer: 'Amazon',
        href: 'https://www.coursera.org/account/accomplishments/specialization/certificate/BW8ZJKANHPH5',
        courses: [
          {
            title: 'AWS Cloud Technical Essentials',
            href: 'https://www.coursera.org/account/accomplishments/certificate/42KDWYQFQ9SK',
          },
          {
            title: 'AWS Cloud Addressing Security Risk',
            href: 'https://www.coursera.org/account/accomplishments/certificate/UN9M2TQRBBJV',
          },
          {
            title: 'AWS Cloud Building Serverless Applications',
            href: 'https://www.coursera.org/account/accomplishments/certificate/HPG7K3KRS52T',
          },
          {
            title: 'AWS Cloud Migrating to the AWS Cloud',
            href: 'https://www.coursera.org/account/accomplishments/certificate/4L4WXEKJA8GE',
          },
        ],
      },
    ],
  },
  {
    icon: 'languages',
    items: [
      { title: 'Cambridge Certificate in Advanced English' },
      { title: 'Deutsches Sprachdiplom II (DSD)' },
      { title: 'Hanyu Shuiping Kaoshi (HSK)' },
    ],
  },
];

export function getCertificationGroups(lang: Lang): CertificationGroup[] {
  const t = usePageTranslations(lang).about;
  return CERTIFICATION_STRUCTURE.map((group, index) => ({
    title: t.certGroupTitles[index],
    logo: group.logo,
    icon: group.icon,
    items: group.items.map((cert, certIndex) =>
      index === 2 ? { ...cert, issuer: t.certLanguageLevels[certIndex] } : cert
    ),
  }));
}

export interface Domain {
  title: string;
  context: string;
  icon: AboutIconName;
}

const DOMAIN_ICONS: AboutIconName[] = ['eye', 'message', 'sparkles', 'shield', 'smile'];

export function getDomains(lang: Lang): Domain[] {
  return usePageTranslations(lang).about.domains.map((domain, index) => ({
    ...domain,
    icon: DOMAIN_ICONS[index],
  }));
}

const PRINCIPLE_ICONS = ['award', 'users', 'briefcase'] as const;

export function getPrinciples(lang: Lang): { title: string; icon: AboutIconName }[] {
  return usePageTranslations(lang).about.principles.map((title, index) => ({
    title,
    icon: PRINCIPLE_ICONS[index],
  }));
}
