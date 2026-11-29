// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { remarkReadingTime } from './src/lib/remark-reading-time.mjs';
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const SITE_URL = 'https://sarveshtalele.org';

// Old URLs that now redirect. They stay working but are kept out of the sitemap.
const redirects = {
  '/blog': '/newsletter',
  '/blog/i-built-a-financial-ai-that-refuses-to-guess': '/newsletter/i-built-a-financial-ai-that-refuses-to-guess',
  '/references': '/newsletter/notes',
  '/claude': '/newsletter/claude',
  '/claude/quiz': '/newsletter/claude',
  '/claude/review': '/newsletter/claude',
  '/claude/foundations': '/newsletter/claude',
  '/claude/professional': '/newsletter/claude',
};

/** Last-updated date for every newsletter article, read from its frontmatter (for <lastmod>). */
function articleDates() {
  const dir = './content/newsletter';
  const dates = new Map();
  for (const name of readdirSync(dir)) {
    if (name.startsWith('_') || name.startsWith('.')) continue;
    const p = join(dir, name);
    const file = statSync(p).isDirectory()
      ? ['index.md', 'index.mdx'].map((f) => join(p, f)).find(existsSync)
      : /\.mdx?$/.test(name)
        ? p
        : null;
    if (!file) continue;
    const m = readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const d = m ? (parse(m[1]) ?? {}) : {};
    if (d.draft) continue;
    const date = d.updatedDate ?? d.pubDate ?? d.date;
    if (date) dates.set(`/newsletter/${name.replace(/\.mdx?$/, '')}/`, new Date(date));
  }
  return dates;
}
const lastmods = articleDates();
const newest = [...lastmods.values()].sort((a, b) => b.valueOf() - a.valueOf())[0] ?? new Date();

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  // Styles are built into each page: the first paint needs no extra request.
  build: { inlineStylesheets: 'always' },
  trailingSlash: 'ignore',
  // The blog became the newsletter and Claude Prep was retired; keep old links working.
  redirects,

  integrations: [
    mdx(),
    sitemap({
      // Redirect stubs and the 404 page are not real pages.
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, '') || '/';
        return !(path in redirects) && !path.startsWith('/404') && path !== '/search';
      },
      serialize(item) {
        const path = new URL(item.url).pathname;
        const date = lastmods.get(path);
        if (date) return { ...item, lastmod: date.toISOString(), changefreq: ChangeFreqEnum.MONTHLY, priority: 0.8 };
        if (path === '/' || path.startsWith('/newsletter'))
          return {
            ...item,
            lastmod: newest.toISOString(),
            changefreq: ChangeFreqEnum.WEEKLY,
            priority: path === '/' ? 1 : 0.7,
          };
        return { ...item, changefreq: ChangeFreqEnum.MONTHLY, priority: 0.5 };
      },
    }),
  ],
  markdown: {
    processor: unified(),
    remarkPlugins: [remarkMath, remarkReadingTime],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    // three.js is one lazy-loaded chunk on the homepage only.
    build: { chunkSizeWarningLimit: 700 },
  },
});
