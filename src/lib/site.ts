/**
 * Technical, rarely-changing site config. Everything about *you* (name, bio,
 * socials, skills, stats) lives in Markdown under content/ — see
 * src/lib/content.ts for the typed accessors.
 */
export const SITE = {
  url: 'https://sarveshtalele.org',
  locale: 'en',
  /** Short brand name used in <title> suffixes and the navbar. */
  name: 'Sarvesh Talele',
} as const;

export const GITHUB_USERNAME = 'sarveshtalele';

/**
 * Search-engine ownership tokens. Paste the code from Google Search Console
 * ("HTML tag" method: the value of content="…") and Bing Webmaster Tools, then
 * merge. Leave empty to skip. See README → "Search engines and AI assistants".
 */
export const SEARCH_VERIFICATION = {
  google: '',
  bing: '',
} as const;

/** Google Analytics 4 measurement ID. Leave empty to disable analytics (and keep the CSP tight). */
export const GA_MEASUREMENT_ID = '';

/**
 * Giscus comments (https://giscus.app). Fill these in after enabling
 * Discussions on the repository — comments stay hidden until then.
 */
export const GISCUS = {
  repo: '',
  repoId: '',
  category: 'General',
  categoryId: '',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Projects', href: '/projects' },
  { label: 'Newsletter', href: '/newsletter' },
  { label: 'About', href: '/about' },
] as const;

/** Footer columns. Order matters: they read left to right (two columns on phones). */
export const FOOTER_COLUMNS = [
  {
    title: 'Site',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Projects', href: '/projects' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Newsletter',
    links: [
      { label: 'Latest', href: '/newsletter' },
      { label: 'Archive', href: '/newsletter/archive' },
      { label: 'Notes', href: '/newsletter/notes' },
      { label: 'Products', href: '/newsletter/products' },
    ],
  },
  {
    title: 'Profile',
    links: [
      { label: 'Experience', href: '/experience' },
      { label: 'Certifications', href: '/certifications' },
      { label: 'Publications', href: '/publications' },
      { label: 'Search', href: '/search' },
    ],
  },
] as const;

export const FOOTER_LEGAL = [{ label: 'Privacy', href: '/privacy' }] as const;
